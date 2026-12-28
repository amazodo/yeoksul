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

test('생년월일 없이 열고, 이번 달은 오늘부터, 다음 달은 모든 날이 점수와 풀이와 함께 나온다', async ({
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
  const picks = page.locator('[data-day-picks] [data-day]');
  await expect(picks).toHaveCount(3);
  await expect(picks.first()).toContainText(/\d+점 (대길|길)/);
  await expect(picks.first()).toContainText('이날의 별은');
  await openAllDetails(page);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('할 일을 바꾸면 권하는 날이 달라지고, 출산은 의사와 정하라는 안내가 함께 나온다', async ({
  page,
}) => {
  await openDaypick(page);
  await page.getByRole('button', { name: '다음 달' }).click();
  const daysOf = () =>
    page
      .locator('[data-day-picks] [data-day]')
      .evaluateAll((items) => items.map((item) => item.getAttribute('data-day')));
  const marriage = await daysOf();
  await page.getByText('이사', { exact: true }).click();
  await expect(page.locator('[data-activity="moving"]')).toBeVisible();
  expect(await daysOf()).not.toEqual(marriage);
  await expect(page.locator('[data-birth-note]')).toHaveCount(0);
  await page.getByText('출산', { exact: true }).click();
  await expect(page.locator('[data-birth-note]')).toContainText('담당 의사와 정하세요');
  await expect(page.locator('[data-day-grade="terrible"]')).toHaveCount(0);
});

test('까닭의 이름과 책은 참고에만 있고, 새로 고치면 고른 것이 남지 않는다', async ({ page }) => {
  await openDaypick(page);
  await page.getByText('개업', { exact: true }).click();
  await page.getByRole('button', { name: '다음 달' }).click();
  await switchMode(page, '전문가 모드');
  await openAllDetails(page);
  await expect(page.locator('[data-day-picks]')).not.toContainText(/월파|협기변방서|DV-D/);
  await expect(page.locator('[data-day-others]')).not.toContainText(/월파|협기변방서|DV-D/);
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

test('달력: 지난 날은 못 누르고, 권하는 날과 오늘이 표시되며, 누르면 접힌 날의 풀이도 펴서 보여 준다 (T16.4)', async ({
  page,
}) => {
  await openDaypick(page);
  const calendar = page.locator('[data-month-calendar]');
  await expect(calendar.getByRole('button')).toHaveCount(DAYS_LEFT);
  await expect(calendar.getByText('오늘', { exact: true })).toHaveCount(1);
  const pickCount = await page.locator('[data-day-picks] [data-day]').count();
  await expect(calendar.locator('[data-calendar-pick]')).toHaveCount(pickCount);
  await page.getByRole('button', { name: '다음 달' }).click();
  await expect(calendar.getByRole('button')).toHaveCount(DAYS_IN_JANUARY);
  await expect(calendar.getByText('오늘', { exact: true })).toHaveCount(0);

  const other = page.locator('[data-day-others] [data-day]').first();
  await expect(other).toBeHidden();
  const day = (await other.getAttribute('data-day')) ?? '';
  await calendar.getByRole('button', { name: new RegExp(`^1월 ${day}일,`) }).click();
  await expect(other).toBeVisible();
  await expect(other).toBeFocused();
  await expect(other).toBeInViewport();
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});
