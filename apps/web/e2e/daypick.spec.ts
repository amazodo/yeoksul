/**
 * 날 고르기 화면 (T13.4, FR-DP-01~07): 첫 화면에서 바로 열기, 할 일과 달 바꾸기, 이번 달은 오늘부터, 손 없는 날,
 * 고를 날이 없는 달, 전문가 모드, 360px 넘침 없음. 대비·구조는 accessibility.spec에서 본다.
 * 오늘은 2026-12-28 09:00(한국)로 고정한다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { openDaypick, openResult, switchMode } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;
/** 고정한 오늘 */
const NOW = new Date('2026-12-28T09:00:00+09:00');
/** 12월 28일부터 31일까지, 1월 */
const DAYS_LEFT = 4;
const DAYS_IN_JANUARY = 31;

test.use({ viewport: MOBILE });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(NOW);
});

/** 문서 가로 넘침(px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 접힌 칸을 모두 편다 */
async function openAllDetails(page: Page) {
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
}

test('생년월일 없이 열고, 이번 달은 오늘부터, 다음 달은 모든 날이 까닭과 함께 나온다', async ({
  page,
}) => {
  await openDaypick(page);
  await expect(page).toHaveTitle('날 고르기 — 코도사');
  await expect(page).toHaveURL(/\/days$/);
  await expect(page.getByRole('heading', { name: '2026년 12월' })).toBeVisible();
  await expect(page.locator('[data-day]')).toHaveCount(DAYS_LEFT);
  await expect(page.getByRole('button', { name: '이전 달' })).toBeDisabled();
  await page.getByRole('button', { name: '다음 달' }).click();
  await expect(page.getByRole('heading', { name: '2027년 1월' })).toBeVisible();
  await expect(page.locator('[data-day]')).toHaveCount(DAYS_IN_JANUARY);
  await openAllDetails(page);
  const main = await page.locator('main').innerText();
  expect(main).toContain('좋은 까닭');
  expect(main).toContain('꺼리는 까닭');
  expect(main).not.toMatch(/\d+\s?점|\d+%|대길|대흉|길일|흉일/);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('할 일을 바꾸면 갈래가 달라지고, 손 없는 날은 이사에만 표시한다', async ({ page }) => {
  await openDaypick(page);
  await page.getByRole('button', { name: '다음 달' }).click();
  const goodDays = page.locator('[data-day-group="good"] [data-day]');
  const daysOf = () =>
    goodDays.evaluateAll((items) => items.map((item) => item.getAttribute('data-day')));
  await expect(page.locator('[data-sonless]')).toHaveCount(0);
  const marriage = await daysOf();
  await page.getByText('이사', { exact: true }).click();
  await expect(page.locator('[data-activity="moving"]')).toBeVisible();
  expect(await daysOf()).not.toEqual(marriage);
  // 2027년 1월의 음력 9·10·19·20·29·30일
  await expect(page.locator('[data-sonless]')).toHaveCount(6);
});

test('전문가 모드는 한자 이름과 근거를 보이고, 새로 고치면 고른 것이 남지 않는다', async ({
  page,
}) => {
  await openDaypick(page);
  await page.getByText('개업', { exact: true }).click();
  await page.getByRole('button', { name: '다음 달' }).click();
  await switchMode(page, '전문가 모드');
  await openAllDetails(page);
  await expect(page.locator('[data-day-words]')).toContainText('월파(月破)');
  await expect(page.locator('[data-evidence-card="daypick-wolpa"]')).toContainText('DV-D66');
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page.reload();
  await expect(page.locator('[data-activity="marriage"]')).toBeVisible();
  await expect(page.getByRole('heading', { name: '2026년 12월' })).toBeVisible();
});

test('내 사주를 본 뒤에도 열리고, 돌아가면 내 사주가 그대로 있다', async ({ page }) => {
  await openResult(page);
  await page.getByRole('button', { name: '날 고르기 보기' }).click();
  await expect(page.getByRole('heading', { name: '날 고르기', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: '내 사주로 돌아가기' }).click();
  await expect(page.getByRole('heading', { name: '사주 원국' })).toBeVisible();
});
