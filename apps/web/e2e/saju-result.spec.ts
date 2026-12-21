import { expect, test, type Page, type Request } from '@playwright/test';

import { SAMPLE_ENTRY, chartPillars, fillBirth, type BirthEntry } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;
/** 결과 표시 시간 한도 (NFR-WEB-05) */
const RESULT_LIMIT_MS = 1000;

test.use({ viewport: MOBILE });

/** 2024-02-04(입춘 날) 시각 모름 서울 종로구 */
const IPCHUN_UNKNOWN: BirthEntry = {
  ...SAMPLE_ENTRY,
  year: '2024',
  month: '2',
  day: '4',
  time: null,
};

/** 요청에 들어가면 안 되는 입력값: 생년, 시각, 출생지 이름 */
const LEAK_PATTERN = /1990|14:30|종로/;

/** URL 인코딩을 풀어 본다 (잘못된 % 표기면 그대로) */
function safeDecode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

/** 폼을 채워 결과 화면으로 간다 */
async function openResult(page: Page, entry: BirthEntry = SAMPLE_ENTRY) {
  await page.goto('/');
  await fillBirth(page, entry);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 원국' })).toBeVisible();
}

/** 화면 모드를 바꾼다 (머리글의 모드 전환, FR-MODE-01) */
async function switchMode(page: Page, name: '쉬운 모드' | '전문가 모드') {
  await page.getByRole('button', { name }).click();
  await expect(page.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true');
}

/** 문서와 원국표의 가로 넘침(px) */
async function horizontalOverflow(page: Page) {
  return page.evaluate(() => {
    const table = document.querySelector('table');
    return {
      page: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      chartRight: Math.ceil(table?.getBoundingClientRect().right ?? Infinity),
    };
  });
}

/** 맨 위로 올려 전체 화면을 찍는다 */
async function screenshot(page: Page, name: string) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await page.screenshot({
    path: `test-results/${name}.png`,
    fullPage: true,
    animations: 'disabled',
  });
}

test('360px: 쉬운·전문가 모드 모두 원국표 가로 스크롤 없음 (NFR-WEB-02, FR-CHART-01)', async ({
  page,
}) => {
  await openResult(page);
  expect(await chartPillars(page)).toEqual(['癸未', '庚辰', '辛巳', '庚午']);
  const table = page.getByRole('table', { name: /사주 원국표/ });
  await expect(table.getByRole('cell', { name: /庚\s*경\s*양 · 금\(金\)/ }).first()).toBeVisible();
  await expect(page.getByText('3글자')).toBeVisible();
  await expect(page.getByRole('heading', { name: '계산 과정' })).toHaveCount(0);
  expect(await horizontalOverflow(page)).toEqual({ page: 0, chartRight: expect.any(Number) });
  expect((await horizontalOverflow(page)).chartRight).toBeLessThanOrEqual(MOBILE.width);
  await screenshot(page, 'saju-easy-360');

  await switchMode(page, '전문가 모드');
  await expect(page.getByRole('heading', { name: '계산 과정' })).toBeVisible();
  const steps = page.getByRole('list').filter({ hasText: '적용 절기' }).getByRole('listitem');
  await expect(steps).toHaveCount(8);
  await expect(page.getByText(/입하\(立夏\) 절입 1990년 5월 6일 03:35/)).toBeVisible();
  await expect(page.getByText('기본 프로파일 · 자시 정자시 · 진태양시 경도 보정')).toBeVisible();
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await screenshot(page, 'saju-expert-360');
});

test('계산과 표시가 1초 안에 끝난다 (NFR-WEB-05)', async ({ page }) => {
  await page.goto('/');
  await fillBirth(page);
  const started = Date.now();
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('table', { name: /사주 원국표/ })).toBeVisible();
  const shownMs = Date.now() - started;
  const calcMs = Number(await page.locator('[data-calc-ms]').getAttribute('data-calc-ms'));
  test
    .info()
    .annotations.push(
      { type: '계산 시간', description: `${String(calcMs)}ms` },
      { type: '누르고 원국표가 보일 때까지', description: `${String(shownMs)}ms` },
    );
  expect(calcMs).toBeLessThan(RESULT_LIMIT_MS);
  expect(shownMs).toBeLessThan(RESULT_LIMIT_MS);
});

test('입춘 날 시각 모름: 이유와 가능한 사주를 모두 보여 준다 (FR-CAL-11·12)', async ({ page }) => {
  await openResult(page, IPCHUN_UNKNOWN);
  const notice = page.getByRole('region', { name: /경계 근처 출생/ });
  await expect(
    notice.getByText('시계로 17:27 이후에 태어났다면 연주·월주가 달라집니다.'),
  ).toBeVisible();
  await expect(
    notice.getByText('시계로 23:32 이후에 태어났다면 연주·월주·일주가 달라집니다.'),
  ).toBeVisible();
  const candidates = notice.getByRole('listitem').filter({ hasText: '甲辰' });
  await expect(candidates).toHaveCount(2);
  expect(await chartPillars(page)).toEqual(['??', '戊戌', '乙丑', '癸卯']);
  await expect(page.getByText(/시각을 몰라 시주는 판단하지 않고/)).toBeVisible();

  await switchMode(page, '전문가 모드');
  await expect(notice.getByText(/경계와 -327\.00분 · 자료 DV-D02/)).toBeVisible();
  await screenshot(page, 'saju-boundary-expert-360');
});

test('입력값을 서버로 보내지 않는다: 요청 어디에도 생년월일·출생지가 없다 (NFR-PRIV-02)', async ({
  page,
}) => {
  const requests: Request[] = [];
  page.on('request', (request) => requests.push(request));
  await openResult(page);
  await switchMode(page, '전문가 모드');
  await switchMode(page, '쉬운 모드');
  const leaked = requests.filter((request) => {
    const text = [request.url(), request.postData() ?? '', JSON.stringify(request.headers())].join(
      ' ',
    );
    return LEAK_PATTERN.test(text) || LEAK_PATTERN.test(safeDecode(text));
  });
  test.info().annotations.push({ type: '요청 수', description: String(requests.length) });
  expect(leaked.map((request) => request.url())).toEqual([]);
  expect(
    requests.filter((request) => request.method() !== 'GET').map((request) => request.url()),
  ).toEqual([]);
});
