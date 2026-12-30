/**
 * 개인정보·보안 전체 점검 (T6.6, NFR-PRIV-01~05). 국내·해외 입력으로 입력 → 결과 → 두 모드 → 이미지 저장까지
 * 가면서, 입력값(생년월일시·출생지)이 나가거나 남는 곳이 없는지 본다.
 * - 나가는 곳: 모든 요청의 주소·본문·머리글, 거쳐 간 화면 주소, 다른 출처로 가는 요청
 * - 남는 곳: localStorage·sessionStorage·쿠키·IndexedDB·Cache Storage·history.state
 * - 공유 이미지: 캔버스에 그린 글, PNG 메타데이터 덩어리
 * - 브라우저 묶음·화면 HTML: 서버 키와 서버 환경 변수 이름 (NFR-PRIV-05)
 * - AI 상담(T8.8): 질문 요청 본문의 키 목록과 입력값, 대화가 저장소에 남지 않는지
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

import { type Locator, type Page, type Request, type Response } from '@playwright/test';

import { REMEMBERED_ENTRY_KEY } from '../src/features/birth-form/remembered-entry';
import { CHAT_PATH } from '../src/features/chat/contract';
import { REFINE_PATH } from '../src/features/refine/contract';
import { FEATURES } from '../src/lib/feature-flags';
import { SERVICE_VERSION } from '../src/lib/site';

import { CHAT_ON, expect, REFINE_ON, test } from './fixtures';
import {
  addNamingPerson,
  enterThrows,
  fillBirth,
  fillDateTimeSex,
  jsonKeys,
  openDaypick,
  openGunghap,
  openIching,
  openHouse,
  openWays,
  openNaming,
  openNamingFromHome,
  openZiwei,
  openResult,
  PARTNER_ENTRY,
  readName,
  switchMode,
  waitForHydration,
} from './helpers';

/** 국내 입력(helpers의 1990-05-15 14:30 서울 종로)이 새면 보이는 글 */
const DOMESTIC_LEAK = /1990|14:30|오후 2시|종로|서울/;
/** 궁합 상대의 입력(helpers의 1988-03-12 09:10 부산 해운대)이 새면 보이는 글 */
const PARTNER_LEAK = /1988|0?9:10|부산|해운대/;
/** 이름 풀이에 넣은 이름(남궁슬기)이 새면 보이는 글 */
const NAME_LEAK = /남궁|슬기|南宮|璱|지혜|智慧/;
/** 자미두수의 음력 생일과 오행국 (대표 사례), 계산 결과에 실은 일주의 날짜 */
const ZIWEI_LEAK = /4월 21일|토오국|dayDate|"lunar"/;

/** 주역 점에서 나온 괘(수화기제 → 수풍정)가 새면 보이는 글 */
const HEXAGRAM_LEAK = /기제|既濟|수풍정|水風井|iching-hexagram/;
/** 해외 입력: 1990-06-15 14:30 (경도는 화면에서 읽어 새는 글에 더한다) */
const OVERSEAS_ENTRY = { year: '1990', month: '6', day: '15', time: '14:30', sex: '여' } as const;
/** 해외 입력의 시간대: 미국 시카고 */
const OVERSEAS_ZONE = 'America/Chicago';
/** AI 다듬기 요청 본문에 있어도 되는 키 (Q8 결정, NFR-PRIV-03) */
const REFINE_KEYS = ['cardIds', 'sentences', 'text', 'topic', 'topics'];
/** AI 상담 요청 본문(첫 질문)의 키: 맥락(엔진 요약 줄·주제 문장)·앞 대화·질문뿐 (ADR-0005 2절) */
const CHAT_KEYS = [
  'cardIds',
  'context',
  'facts',
  'history',
  'id',
  'question',
  'sentences',
  'text',
  'topic',
  'topics',
];
/** PNG 안에 글을 담을 수 있는 덩어리 */
const PNG_TEXT_CHUNKS = new Set(['tEXt', 'iTXt', 'zTXt', 'eXIf', 'tIME']);
/** 브라우저로 가면 안 되는 서버 전용 글: 키 접두어, 서버 환경 변수 이름, AI SDK의 머리글 이름 */
const SERVER_ONLY = [
  /sk-ant-/,
  /ANTHROPIC_API_KEY/,
  /YEOKSUL_AI_(?:ENABLED|MODEL)/,
  /YEOKSUL_CHAT_ENABLED/,
  // 로컬 e2e 서버의 가짜 키 값 (playwright.config.ts): 키 값이 화면으로 가지 않는지 실제 값으로 본다
  /e2e-dummy-not-a-key/,
  /LOG_LEVEL/,
  /anthropic-version/,
];

/** 나간 요청과 거쳐 간 화면 주소를 모은다 */
function recordTraffic(page: Page) {
  const requests: Request[] = [];
  const urls: string[] = [];
  page.on('request', (request) => requests.push(request));
  page.on('framenavigated', (frame) => urls.push(frame.url()));
  return { requests, urls };
}

/** URL 인코딩을 풀어 본다 (잘못된 % 표기면 그대로) */
function safeDecode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

/** 요청에서 새면 보일 글: 빌드 파일은 이름이 해시라(숫자가 우연히 맞을 수 있다) 조회 문자열만 본다 */
function requestText(request: Request): string {
  const url = new URL(request.url());
  const where = url.pathname.startsWith('/_next/static/') ? url.search : url.href;
  const text = [where, request.postData() ?? '', JSON.stringify(request.headers())].join(' ');
  return `${text} ${safeDecode(text)}`;
}

/** 다른 출처로 간 요청의 출처 (blob:·data:는 브라우저 안이라 뺀다) */
function foreignOrigins(requests: readonly Request[], origin: string): string[] {
  const origins = requests
    .map((request) => new URL(request.url()))
    .filter((url) => url.protocol !== 'blob:' && url.protocol !== 'data:')
    .map((url) => url.origin)
    .filter((other) => other !== origin);
  return [...new Set(origins)];
}

/** AI 다듬기는 모든 주제가 검사에 걸린 응답으로 흉내 낸다 (성공 응답이라 세션 저장소에 남는다) */
async function stubRefine(page: Page) {
  await page.route(`**${REFINE_PATH}`, async (route) => {
    const body = JSON.parse(route.request().postData() ?? '{}') as { topics?: unknown[] };
    await route.fulfill({ json: { ok: true, topics: (body.topics ?? []).map(() => null) } });
  });
}

/** 캔버스에 그린 글을 window.drawnText에 모은다 */
async function recordDrawnText(page: Page) {
  await page.addInitScript(() => {
    const drawn: string[] = [];
    Object.assign(window, { drawnText: drawn });
    const prototype = CanvasRenderingContext2D.prototype;
    for (const name of ['fillText', 'strokeText'] as const) {
      const original = Object.getOwnPropertyDescriptor(prototype, name)?.value as (
        this: CanvasRenderingContext2D,
        ...args: unknown[]
      ) => void;
      Object.defineProperty(prototype, name, {
        value(this: CanvasRenderingContext2D, ...args: unknown[]) {
          drawn.push(String(args[0]));
          original.apply(this, args);
        },
      });
    }
  });
}

/** 모아 둔 그린 글을 비운다 */
async function clearDrawnText(page: Page) {
  await page.evaluate(() => {
    (window as unknown as { drawnText: string[] }).drawnText.length = 0;
  });
}

/** 그린 글 */
async function drawnText(page: Page): Promise<string> {
  return page.evaluate(() => (window as unknown as { drawnText: string[] }).drawnText.join('\n'));
}

/** 브라우저에 남은 것: 저장소·쿠키·데이터베이스·캐시·history.state */
async function storedState(page: Page) {
  const browser = await page.evaluate(async () => {
    const dump = (storage: Storage) =>
      Object.keys(storage).map((key) => [key, storage.getItem(key)]);
    const databases = await indexedDB.databases();
    return {
      local: dump(localStorage),
      session: dump(sessionStorage),
      cookie: document.cookie,
      databases: databases.map((database) => database.name),
      caches: await caches.keys(),
      history: JSON.stringify(history.state),
    };
  });
  return { ...browser, cookies: await page.context().cookies() };
}

/** 이미지 칸에서 이미지를 만들어 저장하고 PNG 바이트를 돌려준다 */
async function savePng(section: Locator, fileName: string): Promise<Buffer> {
  await section.getByRole('button', { name: '이미지 만들기' }).click();
  await expect(section).toHaveAttribute('data-share', 'ready');
  const [download] = await Promise.all([
    section.page().waitForEvent('download'),
    section.getByRole('link', { name: '저장하기' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe(fileName);
  return readFileSync(await download.path());
}

/** 결과 화면에서 이미지를 만들어 저장하고 PNG 바이트를 돌려준다 */
async function saveShareImage(page: Page, withBirth: boolean): Promise<Buffer> {
  await page
    .getByRole('navigation', { name: '결과 칸 바로가기' })
    .getByRole('link', { name: '이미지 공유' })
    .click();
  const section = page.getByRole('region', { name: '결과 이미지' });
  if (withBirth) await section.getByLabel('생년월일시·성별·출생지 넣기').check();
  return savePng(section, 'kodosa-saju.png');
}

/** PNG 덩어리 종류 (8바이트 서명 뒤로 길이 4 · 종류 4 · 내용 · CRC 4) */
function pngChunkTypes(png: Buffer): string[] {
  const types: string[] = [];
  for (let offset = 8; offset < png.length; offset += png.readUInt32BE(offset) + 12) {
    types.push(png.toString('latin1', offset + 4, offset + 8));
  }
  return types;
}

/** AI 다듬기 응답을 기다린다. 꺼 두었으면 요청이 없으니 기다리지 않는다 (T20.3, fixtures.ts가 없음을 본다) */
function refineResponse(page: Page): Promise<Response | null> {
  if (!REFINE_ON) return Promise.resolve(null);
  return page.waitForResponse((response) => response.url().endsWith(REFINE_PATH));
}

/** 사주 보기를 누르고 결과와 AI 다듬기 요청 본문을 기다린다 (꺼 두었으면 null) */
async function submitAndRefine(page: Page): Promise<string | null> {
  const refine = refineResponse(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  const response = await refine;
  return response === null ? null : (response.request().postData() ?? '');
}

/** 결과 → 두 모드 → 이미지 저장까지 간 뒤, 새면 안 되는 곳을 모두 본다 */
async function expectNoLeak(page: Page, traffic: ReturnType<typeof recordTraffic>, leak: RegExp) {
  const refineBody = await submitAndRefine(page);
  await switchMode(page, '전문가 모드');
  await switchMode(page, '쉬운 모드');
  const png = await saveShareImage(page, false);
  const origin = new URL(page.url()).origin;
  const leaked = traffic.requests.filter((request) => leak.test(requestText(request)));
  expect(leaked.map((request) => `${request.method()} ${request.url()}`)).toEqual([]);
  expect(traffic.urls.filter((url) => leak.test(safeDecode(url)))).toEqual([]);
  expect(foreignOrigins(traffic.requests, origin)).toEqual([]);
  if (refineBody !== null) {
    expect([...jsonKeys(JSON.parse(refineBody))].sort()).toEqual(REFINE_KEYS);
  }
  const stored = await storedState(page);
  // 세션 저장소에는 AI 다듬기 응답만 남고 입력값은 없다. 다듬기를 껐으면 아무것도 남지 않는다 (T20.3)
  expect(stored.session.length > 0).toBe(REFINE_ON);
  expect(stored.cookies).toEqual([]);
  expect(JSON.stringify(stored)).not.toMatch(leak);
  const drawn = await drawnText(page);
  expect(drawn).toContain('사주');
  expect(drawn).not.toMatch(leak);
  expect(pngChunkTypes(png).filter((type) => PNG_TEXT_CHUNKS.has(type))).toEqual([]);
}

test('국내 입력: 입력 → 결과 → 두 모드 → 이미지 저장까지 입력값이 요청·주소·저장소·이미지에 없다 (NFR-PRIV-01~04)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await recordDrawnText(page);
  await stubRefine(page);
  await page.goto('/');
  await fillBirth(page);
  await expectNoLeak(page, traffic, DOMESTIC_LEAK);
});

/** 새로 고친 결과 화면이 기억한 사주로 다시 뜨고 AI 다듬기 요청까지 끝날 때까지 기다린다 */
async function reloadAndRefine(page: Page) {
  // 이 탭에 남은 다듬기 응답을 지워 요청이 다시 나가게 한다. 응답이 남기 전에 지우면 다시 나가지 않는다
  if (REFINE_ON) await page.waitForFunction(() => sessionStorage.length > 0);
  await page.evaluate(() => {
    sessionStorage.clear();
  });
  const refine = refineResponse(page);
  await page.reload();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  await refine;
}

test('이 기기에 기억하기: 켜도 입력값이 요청·주소에 없고, localStorage 한 곳에만 남는다 (T18.4, FR-IN-08)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await stubRefine(page);
  await page.goto('/');
  await waitForHydration(page);
  await fillBirth(page);
  await page.getByLabel('이 기기에 기억하기').check();
  await submitAndRefine(page);
  await reloadAndRefine(page);
  const leaked = traffic.requests.filter((request) => DOMESTIC_LEAK.test(requestText(request)));
  expect(leaked.map((request) => `${request.method()} ${request.url()}`)).toEqual([]);
  expect(traffic.urls.filter((url) => DOMESTIC_LEAK.test(safeDecode(url)))).toEqual([]);
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  const { local, ...others } = await storedState(page);
  const holders = local.filter((item) => DOMESTIC_LEAK.test(JSON.stringify(item)));
  expect(holders.map(([key]) => key)).toEqual([REMEMBERED_ENTRY_KEY]);
  expect(others.cookies).toEqual([]);
  expect(JSON.stringify(others)).not.toMatch(DOMESTIC_LEAK);
});

test('해외 입력: 나라·시간대·경도도 요청·주소·저장소·이미지에 없다 (NFR-PRIV-01~04)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await recordDrawnText(page);
  await stubRefine(page);
  await page.goto('/');
  await fillDateTimeSex(page, OVERSEAS_ENTRY);
  await page.getByRole('radiogroup', { name: '출생지 지역' }).getByText('해외').click();
  await page.getByLabel('나라').selectOption({ label: '미국' });
  await page.getByLabel('시간대').selectOption(OVERSEAS_ZONE);
  const longitude = await page.getByLabel('경도', { exact: true }).inputValue();
  expect(longitude).toMatch(/^\d+\.\d+$/);
  const leak = new RegExp(
    ['1990', '14:30', '오후 2시', '미국', 'America', 'Chicago', longitude.replace('.', '\\.')].join(
      '|',
    ),
  );
  await expectNoLeak(page, traffic, leak);
});

test('공유 이미지: 넣기를 고르면 그린 글에 입력값이 있다 (검사가 실제로 잡는지 확인), PNG에 글 덩어리 없음', async ({
  page,
}) => {
  await recordDrawnText(page);
  await stubRefine(page);
  await page.goto('/');
  await fillBirth(page);
  await submitAndRefine(page);
  const png = await saveShareImage(page, true);
  const drawn = await drawnText(page);
  expect(drawn).toMatch(/1990/);
  expect(drawn).toMatch(/종로/);
  const types = pngChunkTypes(png);
  expect([types[0], types.at(-1)]).toEqual(['IHDR', 'IEND']);
  expect(types.filter((type) => PNG_TEXT_CHUNKS.has(type))).toEqual([]);
});

test('AI 상담: 질문 요청 본문·주소·저장소에 입력값이 없고, 질문·답은 저장하지 않는다 (T8.8, NFR-PRIV-03)', async ({
  page,
}) => {
  test.skip(!CHAT_ON, 'AI 상담을 숨겨 두었거나 이 배포 주소가 켜지 않았다');
  const traffic = recordTraffic(page);
  await stubRefine(page);
  const bodies: string[] = [];
  const answer = '원국을 보면 이 화면의 풀이대로 읽어요.';
  await page.route(`**${CHAT_PATH}`, async (route) => {
    bodies.push(route.request().postData() ?? '');
    const sentences = [{ text: answer, sourceIds: ['engine.pillars'] }];
    await route.fulfill({ json: { ok: true, kind: 'answer', sentences } });
  });
  await page.goto('/');
  await fillBirth(page);
  await submitAndRefine(page);
  const question = '올해 운에서 마음 쓸 점은요?';
  const section = page.locator('section[data-chat]');
  await section.getByLabel('질문', { exact: true }).fill(question);
  await section.getByRole('button', { name: '묻기' }).click();
  await expect(section.locator('[data-chat-entry="answer"]')).toContainText(answer);
  expect(bodies).toHaveLength(1);
  const body = bodies[0] ?? '';
  expect(body).not.toMatch(DOMESTIC_LEAK);
  expect(body).toContain(question);
  expect([...jsonKeys(JSON.parse(body))].sort()).toEqual(CHAT_KEYS);
  const urls = traffic.requests.map((request) => request.url()).concat(traffic.urls);
  expect(
    urls.filter((url) => DOMESTIC_LEAK.test(safeDecode(url)) || url.includes('question')),
  ).toEqual([]);
  const stored = JSON.stringify(await storedState(page));
  expect(stored).not.toMatch(DOMESTIC_LEAK);
  expect(stored).not.toContain(question);
  expect(stored).not.toContain(answer);
});

test('궁합: 이미지 저장까지 두 사람의 입력값이 요청·주소·저장소·이미지에 없고, 새로 고치면 상대도 지워진다 (T10.5·6, FR-GH-09·10)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await recordDrawnText(page);
  await stubRefine(page);
  await openGunghap(page);
  const before = traffic.requests.length;
  await switchMode(page, '전문가 모드');
  await switchMode(page, '쉬운 모드');
  const png = await savePng(
    page.getByRole('region', { name: '궁합 이미지' }),
    'kodosa-gunghap.png',
  );
  // 상대를 넣은 뒤에도 AI를 부르지 않는다 (FR-GH-10)
  const later = traffic.requests.slice(before).map((request) => new URL(request.url()).pathname);
  expect(later.filter((name) => [REFINE_PATH, CHAT_PATH].includes(name))).toEqual([]);
  const leak = new RegExp(`${DOMESTIC_LEAK.source}|${PARTNER_LEAK.source}`);
  const leaked = traffic.requests.filter((request) => leak.test(requestText(request)));
  expect(leaked.map((request) => `${request.method()} ${request.url()}`)).toEqual([]);
  expect(traffic.urls.filter((url) => leak.test(safeDecode(url)))).toEqual([]);
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  expect(JSON.stringify(await storedState(page))).not.toMatch(leak);
  const drawn = await drawnText(page);
  expect(drawn).toContain('궁합');
  expect(drawn).not.toMatch(leak);
  expect(pngChunkTypes(png).filter((type) => PNG_TEXT_CHUNKS.has(type))).toEqual([]);
  await expect(page).toHaveURL(/\/gunghap$/);
  await page.reload();
  await expect(page.getByRole('heading', { name: '입력한 사주 정보가 없습니다' })).toBeVisible();
  await openResult(page);
  await page.getByRole('button', { name: '궁합 보기' }).click();
  await expect(page.getByLabel('태어난 해')).toHaveValue('');
});

test('이름 풀이: 이름이 요청·주소·저장소에 없고, 나갔다 오면 지워진다 (T11.4, FR-NM-07)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await stubRefine(page);
  await openNaming(page, '남궁', '슬기');
  await expect(page.locator('[data-name-sounds]')).toContainText('슬');
  await page.getByLabel('슬', { exact: true }).selectOption('璱');
  await page.getByText('요즘 작명소', { exact: true }).click();
  await page.getByText('배움과 슬기', { exact: true }).click();
  await page.getByText('딸', { exact: true }).click();
  await page.getByRole('button', { name: /개 더 보기/ }).click();
  await page.getByRole('button', { name: '남궁지혜 풀이 보기' }).click();
  const leaked = traffic.requests.filter((request) => NAME_LEAK.test(requestText(request)));
  expect(leaked.map((request) => `${request.method()} ${request.url()}`)).toEqual([]);
  expect(traffic.urls.filter((url) => NAME_LEAK.test(safeDecode(url)))).toEqual([]);
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  expect(JSON.stringify(await storedState(page))).not.toMatch(NAME_LEAK);
  await page.getByRole('link', { name: '내 사주로 돌아가기' }).click();
  await page.getByRole('button', { name: '이름 보기' }).click();
  await expect(page.getByLabel('성', { exact: true })).toHaveValue('');
  await expect(page.locator('[data-name-sounds]')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('[data-no-saju]')).toBeVisible();
  await expect(page.getByLabel('성', { exact: true })).toHaveValue('');
});

test('이름 풀이: 부모님의 사주와 이름이 요청·주소·저장소에 없고, 새로 고치면 지워진다 (T11.10, FR-NM-14)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await openNamingFromHome(page);
  await page.getByLabel('아버지 이름').fill('슬기');
  await addNamingPerson(page, '아버지', PARTNER_ENTRY);
  await readName(page, '남궁', '건우');
  await expect(page.locator('[data-name-parent="father"]')).toBeVisible();
  for (const leak of [NAME_LEAK, PARTNER_LEAK]) {
    const leaked = traffic.requests.filter((request) => leak.test(requestText(request)));
    expect(leaked.map((request) => `${request.method()} ${request.url()}`)).toEqual([]);
    expect(traffic.urls.filter((url) => leak.test(safeDecode(url)))).toEqual([]);
    expect(JSON.stringify(await storedState(page))).not.toMatch(leak);
  }
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  await page.reload();
  await expect(page.locator('[data-no-saju]')).toBeVisible();
  await expect(page.locator('[data-person-summary]')).toHaveCount(0);
  await expect(page.getByLabel('아버지 이름')).toHaveValue('');
});

test('집 살펴보기: 고른 답이 요청·주소·저장소에 없고, 나갔다 오면 지워진다 (T15.3, FR-HS-05)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await openHouse(page);
  const before = JSON.stringify(await storedState(page));
  const visited = traffic.urls.length;
  await page.getByLabel('현관문이 있는 쪽').selectOption('북쪽');
  await page.getByLabel('태어난 해').selectOption('1984년');
  await page.locator('[data-house-area="shape"] summary').click();
  await page.getByText('훨씬 넓어요', { exact: true }).click();
  await expect(page.locator('[data-house-point="house-yard-empty"]')).toBeVisible();
  await expect(page).toHaveURL(/\/house$/);
  expect(traffic.urls.length).toBe(visited);
  expect(traffic.requests.filter((request) => request.method() !== 'GET')).toEqual([]);
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  expect(JSON.stringify(await storedState(page))).toBe(before);
  await page.getByRole('link', { name: '첫 화면으로' }).click();
  await page.getByRole('button', { name: '집 살펴보기 시작' }).click();
  await expect(page.locator('[data-house-waiting]')).toBeVisible();
});

test('자미두수: 음력 생일과 명반이 요청·주소·저장소에 없다 (T14.4, FR-ZW-01)', async ({ page }) => {
  await stubRefine(page);
  const traffic = recordTraffic(page);
  await openZiwei(page);
  await expect(page.locator('[data-ziwei-birth]')).toContainText('4월 21일');
  const leaked = traffic.requests.filter((request) => ZIWEI_LEAK.test(requestText(request)));
  expect(leaked.map((request) => `${request.method()} ${request.url()}`)).toEqual([]);
  expect(traffic.urls.filter((url) => ZIWEI_LEAK.test(safeDecode(url)))).toEqual([]);
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  expect(JSON.stringify(await storedState(page))).not.toMatch(ZIWEI_LEAK);
  await page.reload();
  await expect(page.getByRole('heading', { name: '입력한 사주 정보가 없습니다' })).toBeVisible();
});

test('주역 점: 나온 괘가 요청·주소·저장소에 없고, 나갔다 오면 지워진다 (T12.4, FR-IC-06)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await openIching(page);
  await enterThrows(page, [3, 0, 1, 2, 1, 2]);
  await expect(page.locator('[data-hexagram-title]')).toHaveText([/수화기제$/, /수풍정$/]);
  const leaked = traffic.requests.filter((request) => HEXAGRAM_LEAK.test(requestText(request)));
  expect(leaked.map((request) => `${request.method()} ${request.url()}`)).toEqual([]);
  expect(traffic.requests.filter((request) => request.method() !== 'GET')).toEqual([]);
  expect(traffic.urls.filter((url) => HEXAGRAM_LEAK.test(safeDecode(url)))).toEqual([]);
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  expect(JSON.stringify(await storedState(page))).not.toMatch(HEXAGRAM_LEAK);
  await page.getByRole('link', { name: '첫 화면으로' }).click();
  await page.getByRole('button', { name: '주역 점 보기' }).click();
  await expect(page.locator('[data-throws]')).toHaveAttribute('data-throws', '0');
});

test('날 고르기: 고른 할 일과 달이 요청·주소·저장소에 없다 (T13.4, FR-DP-06)', async ({ page }) => {
  const traffic = recordTraffic(page);
  await openDaypick(page);
  const before = JSON.stringify(await storedState(page));
  const visited = traffic.urls.length;
  await page.getByText('이사', { exact: true }).click();
  await page.getByRole('button', { name: '다음 달' }).click();
  await expect(page.locator('[data-activity="moving"] [data-day-picks]')).toBeAttached();
  await expect(page).toHaveURL(/\/days$/);
  expect(traffic.urls.length).toBe(visited);
  expect(traffic.requests.filter((request) => request.method() !== 'GET')).toEqual([]);
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  expect(JSON.stringify(await storedState(page))).toBe(before);
});

test('방향 고르기: 고른 할 일과 가는 쪽이 요청·주소·저장소에 없다 (T19.1, FR-QM-06)', async ({
  page,
}) => {
  const traffic = recordTraffic(page);
  await openWays(page);
  const before = JSON.stringify(await storedState(page));
  const visited = traffic.urls.length;
  await page.getByText('먼 길', { exact: true }).click();
  const target = page.getByRole('radiogroup', { name: '가려는 쪽' });
  await target.getByText('서쪽', { exact: true }).click();
  await page.getByRole('button', { name: '다음 날' }).click();
  await expect(page.locator('[data-way-answer="west"]')).toBeAttached();
  await expect(page).toHaveURL(/\/ways$/);
  expect(traffic.urls.length).toBe(visited);
  expect(traffic.requests.filter((request) => request.method() !== 'GET')).toEqual([]);
  expect(foreignOrigins(traffic.requests, new URL(page.url()).origin)).toEqual([]);
  expect(JSON.stringify(await storedState(page))).toBe(before);
});

test('궁합 이미지: 고른 사람의 입력값만 그린다 (검사가 실제로 잡는지 확인), PNG에 글 덩어리 없음 (T10.6)', async ({
  page,
}) => {
  await recordDrawnText(page);
  await stubRefine(page);
  await openGunghap(page);
  const section = page.getByRole('region', { name: '궁합 이미지' });
  const mine = section.getByLabel('내 생년월일시·성별·출생지 넣기');
  await mine.check();
  await savePng(section, 'kodosa-gunghap.png');
  const mineOnly = await drawnText(page);
  expect(mineOnly).toMatch(/1990/);
  expect(mineOnly).not.toMatch(PARTNER_LEAK);
  await clearDrawnText(page);
  await mine.uncheck();
  await section.getByLabel('상대의 생년월일시·성별·출생지 넣기').check();
  const png = await savePng(section, 'kodosa-gunghap.png');
  const partnerOnly = await drawnText(page);
  expect(partnerOnly).toMatch(/1988/);
  expect(partnerOnly).toMatch(/해운대/);
  expect(partnerOnly).not.toMatch(DOMESTIC_LEAK);
  expect(pngChunkTypes(png).filter((type) => PNG_TEXT_CHUNKS.has(type))).toEqual([]);
});

/** 폴더 아래 모든 파일 */
function filesUnder(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(full) : [full];
  });
}

/** 글에서 찾은 서버 전용 글의 이름 (값은 적지 않는다) */
function serverOnlyHits(label: string, text: string): string[] {
  return SERVER_ONLY.filter((pattern) => pattern.test(text)).map(
    (pattern) => `${label}: ${pattern.source}`,
  );
}

/** 배포 주소를 점검하는 중인지 (그때는 로컬 빌드 폴더가 그 배포와 같다는 보장이 없다) */
const REMOTE = (process.env.E2E_BASE_URL ?? '') !== '';

/** 화면을 돌며 받은 HTML·JS·CSS·데이터 본문을 모은다: 첫 화면, 해외 칸(따로 받는 묶음), 결과, 이미지 */
async function servedTexts(page: Page): Promise<Map<string, string>> {
  const texts = new Map<string, string>();
  const pending: Promise<void>[] = [];
  page.on('response', (response) => {
    const type = response.request().resourceType();
    if (!['document', 'script', 'stylesheet', 'fetch'].includes(type)) return;
    const name = new URL(response.url()).pathname;
    pending.push(
      response.text().then(
        (text) => void texts.set(name, text),
        () => undefined,
      ),
    );
  });
  await stubRefine(page);
  await page.goto('/');
  await waitForHydration(page);
  await page.getByRole('radiogroup', { name: '출생지 지역' }).getByText('해외').click();
  await expect(page.getByLabel('나라')).toBeVisible();
  await page.goto('/');
  await waitForHydration(page);
  await fillBirth(page);
  await submitAndRefine(page);
  await switchMode(page, '전문가 모드');
  await saveShareImage(page, false);
  await Promise.all(pending);
  return texts;
}

test('브라우저로 가는 파일(HTML·JS·CSS, 로컬은 .next/static 전부)에 서버 키·서버 환경 변수 이름이 없다 (NFR-PRIV-05)', async ({
  page,
}) => {
  const texts = await servedTexts(page);
  expect(texts.size).toBeGreaterThan(10);
  const hits = [...texts].flatMap(([name, text]) => serverOnlyHits(name, text));
  if (!REMOTE) {
    // 로컬 e2e 서버는 .env.local을 읽는 같은 빌드다: 받지 않은 조각까지 본다
    const root = path.dirname(test.info().config.configFile ?? '');
    const files = filesUnder(path.join(root, '.next', 'static'));
    expect(files.length).toBeGreaterThan(20);
    for (const file of files) {
      hits.push(...serverOnlyHits(path.relative(root, file), readFileSync(file, 'latin1')));
    }
  }
  expect(hits).toEqual([]);
});

test('보안 머리글: 다른 사이트로 주소를 보내지 않고, 틀 안에 넣을 수 없고, 서버 종류를 알리지 않는다', async ({
  request,
}) => {
  for (const target of ['/', '/saju']) {
    const headers = (await request.get(target)).headers();
    expect(headers).toMatchObject({
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer',
      'x-frame-options': 'DENY',
    });
    const csp = headers['content-security-policy'] ?? '';
    for (const directive of [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "connect-src 'self'",
      "img-src 'self' data: blob:",
      "frame-ancestors 'none'",
      "object-src 'none'",
    ]) {
      expect(csp).toContain(directive);
    }
    // 운영 빌드에는 eval을 허용하지 않는다 (개발 서버만, T8.6)
    expect(csp).not.toContain('unsafe-eval');
    expect(headers['permissions-policy']).toContain('geolocation=()');
    expect(headers['x-powered-by']).toBeUndefined();
  }
  // AI 다듬기 응답은 캐시에 남지 않는다. 빈 본문이라 AI를 켠 서버도 Claude를 부르지 않고 거절한다
  const api = await request.post(REFINE_PATH, { data: {} });
  expect(api.ok()).toBe(false);
  expect(api.headers()['cache-control']).toBe('no-store');
});

test('전체 CSP: 입력 → 결과 → 전문가 모드 → 공유 이미지까지 막힌 것이 없다 (T8.6)', async ({
  page,
}) => {
  const violations: string[] = [];
  await page.exposeFunction('reportCspViolation', (text: string) => violations.push(text));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      const report = (window as unknown as { reportCspViolation: (text: string) => void })
        .reportCspViolation;
      report(`${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  await openResult(page);
  await switchMode(page, '전문가 모드');
  await switchMode(page, '쉬운 모드');
  const share = page.getByRole('region', { name: '결과 이미지' });
  await share.getByRole('button', { name: '이미지 만들기' }).click();
  await expect(share).toHaveAttribute('data-share', 'ready');
  await expect(share.getByRole('img')).toBeVisible();
  expect(violations).toEqual([]);
});

test('바닥글: 면책 문구·개인정보 안내(보내지 않음, 켰을 때만 남음, 이용 통계 없음)·지원 브라우저·버전이 보인다 (T7.8)', async ({
  page,
}) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(footer).toContainText('과학적으로 검증된 예측이 아닙니다');
  await expect(footer).toContainText('서버로 보내지 않습니다');
  await expect(footer).toContainText("'이 기기에 기억하기'를 켰을 때만 이 브라우저에 남고");
  await expect(footer).toContainText('이용 통계도 모으지 않습니다');
  // AI에 보내는 것은 그 기능을 켰을 때만 적는다 (T17.4, T20.3)
  const refineText = '풀이 문장만 AI(Anthropic Claude)에 보냅니다';
  await expect(footer.getByText(refineText)).toHaveCount(REFINE_ON ? 1 : 0);
  const chatText = '사주 여덟 글자 같은 계산 결과를 보냅니다';
  await expect(footer.getByText(chatText)).toHaveCount(FEATURES.chat ? 1 : 0);
  const keepText = '최대 30일 보관한 뒤 지웁니다';
  await expect(footer.getByText(keepText)).toHaveCount(REFINE_ON || FEATURES.chat ? 1 : 0);
  await expect(footer).toContainText('삼성 인터넷');
  await expect(footer).toContainText(`코도사 v${SERVICE_VERSION}`);
});
