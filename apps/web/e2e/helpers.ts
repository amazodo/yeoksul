import type { Page } from '@playwright/test';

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
  await page.getByRole('radiogroup', { name: '성별' }).getByText(entry.sex).click();
  await choosePlace(page, entry.placeQuery, entry.placeLabel);
}

/** 원국표의 기둥을 시·일·월·연 순서로 읽는다 (모르는 칸은 '?'). 전문가 덧붙임 줄은 건너뛴다 */
export async function chartPillars(page: Page): Promise<string[]> {
  const table = page.getByRole('table', { name: /사주 원국표/ });
  const rows = table.locator('tbody tr:not([data-detail])');
  const read = (row: number) => rows.nth(row).locator('td > span:first-child').allTextContents();
  const [stems, branches] = await Promise.all([read(0), read(1)]);
  return stems.map((stem, index) => `${stem}${branches[index] ?? ''}`);
}
