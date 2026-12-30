/**
 * 집 살펴보기 화면 (T15.3·T15.5, FR-HS-01~11): 방향과 공간의 물음 → 종합 풀이, 나에게 맞는 방향, 360px 넘침 없음.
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

/** 접힌 칸을 모두 편다 */
async function openAllDetails(page: Page) {
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
}

test('방향과 공간을 고르면 점수, 든든한 점, 먼저 할 일, 방향 풀이가 나온다. 360px 넘침 없음', async ({
  page,
}) => {
  await openHouse(page);
  await expect(page).toHaveTitle('집 살펴보기 — 코도사');
  await expect(page).toHaveURL(/\/house$/);
  await expect(page.locator('[data-house-waiting]')).toBeVisible();
  await page.getByLabel('거실의 큰 창이 보는 쪽').selectOption('남쪽');
  await page.getByLabel('현관문이 있는 쪽').selectOption('북쪽');
  await page.getByLabel('안방(잠자는 방)이 있는 쪽').selectOption('남동쪽');
  await page.locator('[data-house-area="entrance"] summary').click();
  await page.getByText('큰 거울', { exact: true }).click();
  await expect(page.locator('[data-fortune-score]')).toContainText(/\d+점/);
  await expect(page.locator('[data-house-summary="good"]')).toContainText('남향이에요');
  await expect(page.locator('[data-house-summary="todo"]')).toContainText('거울을');
  expect(await pointIds(page)).toContain('house-view-mirror');
  await openAllDetails(page);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('태어난 해를 고르면 나에게 맞는 네 방향이 나오고, 원문은 보이지 않는다', async ({ page }) => {
  await openHouse(page);
  await page.getByLabel('태어난 해').selectOption('1984년');
  await page.getByText('남', { exact: true }).click();
  const person = page.locator('[data-house-person]');
  await expect(person.getByRole('listitem')).toHaveCount(4);
  await expect(person.getByRole('listitem').first()).toContainText('북서쪽');
  await page.locator('[data-house-area="shape"] summary').click();
  await page.getByText('넓어서 남아요', { exact: true }).click();
  await switchMode(page, '전문가 모드');
  await expect(page.locator('[data-house-point="house-size-empty"]')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('宅大人少');
  // 참고를 숨겨도 이 주의 말은 화면에 남는다 (T17.1)
  await expect(page.getByText('집을 사거나 옮기는 결정은 이것으로 하지 마세요')).toBeVisible();
});

test('결과 화면에서 가면 태어난 해가 채워져 있고, 바로 열어도 보인다', async ({ page }) => {
  await openResult(page);
  await page.getByRole('button', { name: '집 살펴보기 시작' }).click();
  await expect(page.getByRole('link', { name: '내 사주로 돌아가기' })).toBeVisible();
  await expect(page.locator('[data-house-person]')).toBeVisible();
  await page.goto('/house');
  await expect(page.locator('[data-house-area]')).toHaveCount(6);
  await expect(page.locator('[data-house-person]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: '첫 화면으로' })).toBeVisible();
});

test('방위판: 고른 자리가 그 방위에 놓이고, 태어난 해를 고르면 맞는 네 방향에 표시가 붙는다 (T16.4)', async ({
  page,
}) => {
  await openHouse(page);
  const cell = (direction: string) => page.locator(`[data-plate-direction="${direction}"]`);
  await expect(page.locator('[data-plate-direction]')).toHaveCount(8);
  await page.getByLabel('거실의 큰 창이 보는 쪽').selectOption('남쪽');
  await page.getByLabel('현관문이 있는 쪽').selectOption('북쪽');
  await page.getByLabel('부엌이 있는 쪽').selectOption('북쪽');
  await expect(cell('south')).toHaveText('남쪽거실 창');
  await expect(cell('north')).toHaveText('북쪽현관부엌');
  await page.getByLabel('현관문이 있는 쪽').selectOption('동쪽');
  await expect(cell('north')).toHaveText('북쪽부엌');
  await expect(cell('east')).toHaveText('동쪽현관');
  await page.getByLabel('태어난 해').selectOption('1984년');
  await page.getByText('남', { exact: true }).click();
  await expect(page.locator('[data-plate-direction]').getByText('나와 맞아요')).toHaveCount(4);
  await expect(cell('northwest')).toContainText('나와 맞아요');
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('집의 내력을 넣으면 이사 온 길과 지은 때의 풀이, 별의 판이 나온다. 올해와 이번 달은 늘 보인다 (T15.4)', async ({
  page,
}) => {
  await openHouse(page);
  const seasons = page.locator('[data-house-seasons]');
  await expect(seasons).toContainText('이번 달에 손보기 좋은 쪽은');
  await expect(seasons.locator('[data-season-sides="quiet"]')).toBeVisible();
  await expect(page.locator('[data-star-plate]')).toHaveCount(0);
  await page.getByLabel('현관문이 있는 쪽').selectOption('북쪽');
  await page.getByLabel('안방(잠자는 방)이 있는 쪽').selectOption('남쪽');
  await page.getByLabel('전에 살던 집이 있는 쪽').selectOption('남동쪽');
  await page.getByLabel('집을 지은 때').selectOption('2004~2023');
  const degree = page.getByLabel('거실 창을 바라볼 때의 나침반 숫자');
  await degree.fill('400');
  await expect(page.getByText('0부터 360 사이의 숫자를 넣어 주세요.')).toBeVisible();
  await expect(page.locator('[data-star-plate]')).toHaveCount(0);
  await degree.fill('180');
  await expect(page.getByText('180도는 남쪽이에요.')).toBeVisible();
  expect(await pointIds(page)).toEqual([
    'door-bedroom',
    'moved-kind',
    'moved-calm',
    'moved-bright',
    'star-shape',
    'star-door',
    'star-bedroom',
  ]);
  const plate = page.locator('[data-star-plate]');
  await expect(plate.locator('[data-star-direction]')).toHaveCount(8);
  await expect(plate).toContainText('재물 한창');
  await expect(plate).not.toContainText('운');
  await switchMode(page, '전문가 모드');
  await expect(plate).toContainText('8운 子坐午向');
  await openAllDetails(page);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});
