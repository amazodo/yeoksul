import { expect, type Page } from '@playwright/test';

/** 카카오톡 안에서 연 화면의 브라우저 표시 (T17.3·T17.6) */
export const KAKAOTALK_ANDROID =
  'Mozilla/5.0 (Linux; Android 15; SM-S921N; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36 KAKAOTALK/25.9.0 (INAPP)';

/** 폼에 넣을 출생 정보 */
export interface BirthEntry {
  readonly year: string;
  readonly month: string;
  readonly day: string;
  /** 'HH:MM', 모르면 null */
  readonly time: string | null;
  /** 시각이 대략(±10분)이면 true (T2.5) */
  readonly approximate?: boolean;
  readonly sex: '남' | '여';
  readonly placeQuery: string;
  readonly placeLabel: string;
}

/** 1990-05-15 14:30 여 서울 종로구 (T1.10 대표 사례) */
export const SAMPLE_ENTRY: BirthEntry = {
  year: '1990',
  month: '5',
  day: '15',
  time: '14:30',
  sex: '여',
  placeQuery: '종로',
  placeLabel: '서울특별시 종로구',
};

/** 출생지를 검색해 목록에서 누른다 */
export async function choosePlace(page: Page, query: string, label: string) {
  await page.getByRole('combobox', { name: '출생지' }).fill(query);
  await page.getByRole('option', { name: label }).click();
}

/** 양력 날짜·시각·성별·출생지를 채운다 */
export async function fillBirth(page: Page, entry: BirthEntry = SAMPLE_ENTRY) {
  await fillDateTimeSex(page, entry);
  await choosePlace(page, entry.placeQuery, entry.placeLabel);
}

/** 양력 날짜·시각·성별만 채운다 (출생지는 따로, T6.4) */
export async function fillDateTimeSex(
  page: Page,
  entry: Omit<BirthEntry, 'placeQuery' | 'placeLabel'>,
) {
  await fillDateAndTime(page, entry);
  await chooseSex(page, entry.sex);
}

/** 성별을 고른다 */
async function chooseSex(page: Page, sex: BirthEntry['sex']) {
  await page.getByRole('radiogroup', { name: '성별' }).getByText(sex).click();
}

/** 양력 날짜와 시각을 채운다 */
async function fillDateAndTime(
  page: Page,
  entry: Pick<BirthEntry, 'year' | 'month' | 'day' | 'time' | 'approximate'>,
) {
  await page.getByLabel('태어난 해').fill(entry.year);
  await page.getByLabel('태어난 달').fill(entry.month);
  await page.getByLabel('태어난 날').fill(entry.day);
  if (entry.time === null) {
    await page.getByLabel('모름').check();
  } else {
    const [hour = '', minute = ''] = entry.time.split(':');
    await page.getByLabel('태어난 시 (0~23시)').fill(hour);
    await page.getByLabel('태어난 분').fill(minute);
    if (entry.approximate === true) await page.getByLabel('대략(±10분)').check();
  }
}

/** 원국표의 기둥을 시·일·월·연 순서로 읽는다 (모르는 칸은 '?'). 전문가 덧붙임 줄은 건너뛴다 */
export async function chartPillars(page: Page): Promise<string[]> {
  const table = page.locator('table[data-chart]').first();
  return Promise.all(
    ['hour', 'day', 'month', 'year'].map(async (pillar) => {
      const cells = table.locator(`[data-pillar="${pillar}"][data-char]`);
      const chars = await cells.evaluateAll((items) =>
        items.map((item) => item.getAttribute('data-char') ?? ''),
      );
      return chars.join('');
    }),
  );
}

/** JSON 값의 모든 키 */
export function jsonKeys(value: unknown, keys = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((item) => jsonKeys(item, keys));
  else if (typeof value === 'object' && value !== null) {
    for (const [key, item] of Object.entries(value)) {
      keys.add(key);
      jsonKeys(item, keys);
    }
  }
  return keys;
}

/**
 * React가 서버 HTML을 이어받을 때까지(하이드레이션) 기다린다. 그 전에 친 글이나 붙인 요소는
 * 이어받을 때 지워진다 (WebKit이 느려 T6.7에서 드러남). 이어받은 요소에는 React 내부 속성이 붙는다
 */
export async function waitForHydration(page: Page) {
  await page.waitForFunction(() => {
    const form = document.querySelector('form');
    return form !== null && Object.keys(form).some((key) => key.startsWith('__reactFiber'));
  });
}

/** 폼을 채워 결과 화면으로 간다 */
export async function openResult(page: Page, entry: BirthEntry = SAMPLE_ENTRY) {
  await page.goto('/');
  await waitForHydration(page);
  await fillBirth(page, entry);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
}

/** 궁합 상대: 1988-03-12 09:10 남 부산 해운대구 (T10.5). 내 입력과 겹치는 글이 없어 새면 드러난다 */
export const PARTNER_ENTRY: BirthEntry = {
  year: '1988',
  month: '3',
  day: '12',
  time: '09:10',
  sex: '남',
  placeQuery: '해운대',
  placeLabel: '부산광역시 해운대구',
};

/** 결과 화면에서 궁합 화면(상대 입력)으로 간다 */
export async function openPartnerForm(page: Page) {
  await page.getByRole('button', { name: '궁합 보기' }).click();
  await expect(page.getByRole('heading', { name: '궁합 — 상대의 사주 입력' })).toBeVisible();
}

/** 내 결과 → 상대 입력 → 궁합 결과까지 간다 */
export async function openGunghap(
  page: Page,
  partner: BirthEntry = PARTNER_ENTRY,
  mine: BirthEntry = SAMPLE_ENTRY,
) {
  await openResult(page, mine);
  await openPartnerForm(page);
  await fillBirth(page, partner);
  await page.getByRole('button', { name: '두 사주 견주기' }).click();
  await expect(page.getByRole('heading', { name: /두 사람의 (여덟 글자|원국표)/ })).toBeVisible();
}

/** 내 결과 → 이름 풀이 화면으로 가서 이름을 읽는다 (T11.4) */
export async function openNaming(page: Page, surname: string, givenName: string) {
  await openResult(page);
  await page.getByRole('button', { name: '이름 보기' }).click();
  await expect(page.getByRole('heading', { name: '이름 풀이' })).toBeVisible();
  await readName(page, surname, givenName);
  await expect(page.getByRole('heading', { name: '바람을 담은 이름 추천' })).toBeVisible();
}

/** 첫 화면에서 사주 없이 작명·이름 풀이 화면으로 간다 (T11.8) */
export async function openNamingFromHome(page: Page) {
  await page.goto('/');
  await waitForHydration(page);
  await page.getByRole('button', { name: '작명·이름 보기' }).click();
  await expect(page.getByRole('heading', { name: '작명·이름 풀이', level: 1 })).toBeVisible();
}

/** 성과 이름을 넣고 읽는다 */
export async function readName(page: Page, surname: string, givenName: string) {
  await page.getByLabel('성', { exact: true }).fill(surname);
  await page.getByLabel('이름', { exact: true }).fill(givenName);
  await page.getByRole('button', { name: '이름 보기' }).click();
}

/** 이름 풀이 화면에서 이름 주인이나 부모의 사주를 넣는다. 부모는 성별을 묻지 않는다 (T11.9·T11.10) */
export async function addNamingPerson(
  page: Page,
  label: '이름 주인' | '아버지' | '어머니',
  entry: BirthEntry,
) {
  await page.getByRole('button', { name: `${label}: 사주 넣기` }).click();
  await expect(page.getByRole('heading', { name: `${label}의 사주 넣기` })).toBeFocused();
  await fillDateAndTime(page, entry);
  if (label === '이름 주인') await chooseSex(page, entry.sex);
  await choosePlace(page, entry.placeQuery, entry.placeLabel);
  await page.getByRole('button', { name: '이 사주로 함께 보기' }).click();
  await expect(page.getByRole('button', { name: `${label}: 사주 바꾸기` })).toBeFocused();
}

/** 내 결과 → 자미두수 화면 (T14.4) */
export async function openZiwei(page: Page) {
  await openResult(page);
  await page.getByRole('button', { name: '자미두수 보기' }).click();
  await expect(page.getByRole('heading', { name: '자미두수', level: 1 })).toBeVisible();
}

/** 첫 화면에서 주역 점 화면으로 간다 (T12.4) */
export async function openIching(page: Page) {
  await page.goto('/');
  await waitForHydration(page);
  await page.getByRole('button', { name: '주역 점 보기' }).click();
  await expect(page.getByRole('heading', { name: '주역 점', level: 1 })).toBeVisible();
}

/** 첫 화면에서 날 고르기 화면으로 간다 (T13.4) */
export async function openDaypick(page: Page) {
  await page.goto('/');
  await waitForHydration(page);
  await page.getByRole('button', { name: '날 고르기 보기' }).click();
  await expect(page.getByRole('heading', { name: '날 고르기', level: 1 })).toBeVisible();
}

/** 첫 화면에서 집 살펴보기 화면으로 간다 (T15.3) */
export async function openHouse(page: Page) {
  await page.goto('/');
  await waitForHydration(page);
  await page.getByRole('button', { name: '집 살펴보기 시작' }).click();
  await expect(page.getByRole('heading', { name: '집 살펴보기', level: 1 })).toBeVisible();
}

/** 첫 화면에서 방향 고르기 화면으로 간다 (T19.1) */
export async function openWays(page: Page) {
  await page.goto('/');
  await waitForHydration(page);
  await page.getByRole('button', { name: '방향 고르기 보기' }).click();
  await expect(page.getByRole('heading', { name: '방향 고르기', level: 1 })).toBeVisible();
}

/** 직접 던진 동전 여섯 번의 앞면 수를 넣는다 (첫 번째가 맨 아래 효) */
export async function enterThrows(page: Page, heads: readonly number[]) {
  await page.getByText('내 동전으로 던지기', { exact: true }).click();
  for (const [index, count] of heads.entries()) {
    const group = page.getByRole('radiogroup', { name: `${String(index + 1)}번째 앞면` });
    await group.getByText(`${String(count)}개`, { exact: true }).click();
  }
}

/** 화면 모드를 바꾼다 (머리글의 모드 전환, FR-MODE-01) */
export async function switchMode(page: Page, name: '쉬운 모드' | '전문가 모드') {
  await page.getByRole('button', { name }).click();
  await expect(page.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true');
}
