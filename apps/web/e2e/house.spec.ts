/**
 * 집 살펴보기 화면 (T15.3, FR-HS-01~05): 물음 → 빈 점과 찬 점, 두 모드, 넣지 않은 것, 360px 넘침 없음.
 * 새는 곳은 privacy.spec, 대비·구조는 accessibility.spec에서 본다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { openHouse, openResult, switchMode } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;

test.use({ viewport: MOBILE });

/** 문서 가로 넘침(px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 나온 풀이 카드 */
async function pointIds(page: Page): Promise<(string | null)[]> {
  return page
    .locator('[data-house-point]')
    .evaluateAll((items) => items.map((item) => item.getAttribute('data-house-point')));
}

test('답을 고르면 손볼 곳과 찬 점이 나뉘어 나온다. 점수 없음, 360px 넘침 없음', async ({
  page,
}) => {
  await openHouse(page);
  await expect(page).toHaveTitle('집 살펴보기 — 코도사');
  await expect(page).toHaveURL(/\/house$/);
  await expect(page.getByText('아직 꼽을 점이 없어요.')).toBeVisible();
  await page.getByText('넓어서 남아요', { exact: true }).click();
  await page.getByText('온전해요', { exact: true }).click();
  expect(await pointIds(page)).toEqual([
    'house-size-empty',
    'house-wall-full',
    'house-note-repair',
    'house-note-person',
  ]);
  await expect(page.locator('[data-remedy]')).toHaveCount(1);
  await switchMode(page, '전문가 모드');
  await expect(page.locator('[data-house-point="house-size-empty"]')).toContainText('宅大人少');
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  expect(await page.locator('main').innerText()).not.toMatch(/\d+\s?점|\d+%/);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('결과 화면에서도 가고, 바로 열어도 보인다', async ({ page }) => {
  await openResult(page);
  await page.getByRole('button', { name: '집 살펴보기 시작' }).click();
  await expect(page.getByRole('link', { name: '내 사주로 돌아가기' })).toBeVisible();
  await page.goto('/house');
  await expect(page.locator('[data-house-question]')).toHaveCount(5);
  await expect(page.getByRole('link', { name: '첫 화면으로' })).toBeVisible();
});
