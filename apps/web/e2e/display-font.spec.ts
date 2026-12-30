/**
 * 제목 글꼴 (T16.1·T16.2): 제목 글꼴 파일은 쓰는 글자만 담으므로, 화면마다 제목 글꼴로 적은 글자가 모두 파일에 있는지 본다.
 * 없으면 그 글자만 다른 글꼴로 보인다. 글자를 더할 때는 src/lib/display-text.ts에 적고 pnpm fonts:display를 돌린다.
 */
import { type Page } from '@playwright/test';

import glyphs from '../src/assets/fonts/display-glyphs.json' with { type: 'json' };
import { expect, test } from './fixtures';
import {
  addNamingPerson,
  enterThrows,
  openDaypick,
  openGunghap,
  openHouse,
  openWays,
  openIching,
  openNamingFromHome,
  openPartnerForm,
  openResult,
  openZiwei,
  readName,
  SAMPLE_ENTRY,
  switchMode,
} from './helpers';

/** 글꼴 파일 셋에 든 글자 */
const AVAILABLE = new Set(Object.values(glyphs).join(''));
/** 고정한 오늘: 1월에는 권하는 날이 셋이라 날짜 글자가 다 나온다 */
const NOW = new Date('2027-01-01T09:00:00+09:00');

/** 제목 글꼴로 적었는데 파일에 없는 글자와 그 글 */
async function missingGlyphs(page: Page): Promise<string[]> {
  const texts = await page
    .locator('.font-display')
    .evaluateAll((nodes) => nodes.map((node) => node.textContent.trim()));
  return texts.filter((text) =>
    Array.from(text.replaceAll(/\s/g, '')).some((character) => !AVAILABLE.has(character)),
  );
}

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(NOW);
});

test('첫 화면과 사주 결과(두 모드), 궁합, 자미두수의 제목 글자가 글꼴에 다 있다', async ({
  page,
}) => {
  await openZiwei(page);
  expect(await missingGlyphs(page)).toEqual([]);
  await openGunghap(page);
  expect(await missingGlyphs(page)).toEqual([]);
  await openResult(page);
  expect(await missingGlyphs(page)).toEqual([]);
  await switchMode(page, '전문가 모드');
  expect(await missingGlyphs(page)).toEqual([]);
  await openPartnerForm(page);
  expect(await missingGlyphs(page)).toEqual([]);
  await page.goto('/');
  expect(await missingGlyphs(page)).toEqual([]);
});

test('작명, 주역 점, 날 고르기, 방향 고르기, 집 살펴보기의 제목 글자가 글꼴에 다 있다', async ({
  page,
}) => {
  await openNamingFromHome(page);
  await addNamingPerson(page, '이름 주인', SAMPLE_ENTRY);
  await readName(page, '남궁', '슬기');
  await expect(page.locator('[data-name-report]')).toBeVisible();
  expect(await missingGlyphs(page)).toEqual([]);
  await openIching(page);
  await enterThrows(page, [2, 1, 3, 2, 1, 2]);
  await expect(page.locator('[data-iching-result]')).toBeVisible();
  expect(await missingGlyphs(page)).toEqual([]);
  await openDaypick(page);
  await expect(page.locator('[data-day-picks]')).toBeVisible();
  expect(await missingGlyphs(page)).toEqual([]);
  await openWays(page);
  expect(await missingGlyphs(page)).toEqual([]);
  const target = page.getByRole('radiogroup', { name: '가려는 쪽' });
  for (const name of ['북쪽', '남서쪽']) {
    await target.getByText(name, { exact: true }).click();
    expect(await missingGlyphs(page)).toEqual([]);
  }
  await openHouse(page);
  await page.getByLabel('거실의 큰 창이 보는 쪽').selectOption('남쪽');
  await page.getByLabel('현관문이 있는 쪽').selectOption('북쪽');
  await page.getByLabel('태어난 해').selectOption('1984년');
  await page.getByText('남', { exact: true }).click();
  await page.getByLabel('전에 살던 집이 있는 쪽').selectOption('남동쪽');
  await page.getByLabel('집을 지은 때').selectOption('2004~2023');
  await expect(page.locator('[data-house-person]')).toBeVisible();
  await expect(page.locator('[data-star-plate]')).toBeVisible();
  expect(await missingGlyphs(page)).toEqual([]);
});
