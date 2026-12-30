/**
 * 방향 고르기 화면 (T19.1, FR-QM-01~06): 첫 화면에서 바로 열기, 할 일·가는 쪽·때·날 바꾸기, 밤중, 360px 넘침 없음.
 * 대비·구조는 accessibility.spec에서 본다. 지금은 2026-12-30 10:00(한국)으로 고정한다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { openResult, openWays } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;
/** 고정한 지금: 오전 9시 30분부터의 때 안 */
const NOW = new Date('2026-12-30T10:00:00+09:00');
const MIDNIGHT = new Date('2026-12-30T00:40:00+09:00');
/** 오늘 남은 때와 하루의 때 */
const SLOTS_LEFT = 7;
const SLOTS_A_DAY = 9;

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

/** 지금 풀이하는 방향 */
async function answerOf(page: Page): Promise<string | null> {
  return page.locator('[data-way-answer]').getAttribute('data-way-answer');
}

test('생년월일 없이 열면 지금 가장 좋은 쪽과 오늘 남은 때가 나온다', async ({ page }) => {
  await openWays(page);
  await expect(page).toHaveTitle('방향 고르기 — 코도사');
  await expect(page).toHaveURL(/\/ways$/);
  await expect(page.locator('[data-way-day]')).toContainText('12월 30일 (수)');
  await expect(page.locator('[data-way-day]')).toContainText('오늘');
  await expect(page.locator('[data-way-slot]')).toHaveCount(SLOTS_LEFT);
  await expect(page.locator('[data-way-slot]').first()).toContainText('지금');
  const answer = page.locator('[data-way-answer]');
  await expect(answer).toContainText('오전 9시 30분~11시 30분 (지금)');
  await expect(answer).toContainText(/\d+점 (대길|길|보통)/);
  await expect(page.locator('[data-way-main]')).toHaveCount(1);
  await expect(page.locator('[data-way-cell]')).toHaveCount(8);
  await expect(page.locator('[data-other-way]')).toHaveCount(7);
  await expect(page.getByRole('button', { name: '이전 날' })).toBeDisabled();
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('할 일과 때를 바꾸면 방향이 바뀌고, 다른 날은 아홉 때와 가장 좋은 때를 보인다', async ({
  page,
}) => {
  await openWays(page);
  const meeting = await answerOf(page);
  await page.getByText('시험·발표', { exact: true }).click();
  await expect(page.locator('[data-way-purpose="show"]')).toBeVisible();
  expect(await answerOf(page)).not.toBe(meeting);
  await page.locator('[data-way-slot="酉"]').click();
  await expect(page.locator('[data-way-answer]')).toContainText('오후 5시 30분~7시 30분');
  await page.getByRole('button', { name: '다음 날' }).click();
  await expect(page.locator('[data-way-day]')).toContainText('12월 31일 (목)');
  await expect(page.locator('[data-way-slot]')).toHaveCount(SLOTS_A_DAY);
  await expect(page.locator('[data-way-slot]:has(input:checked)')).toContainText('가장 좋은 때');
  await expect(page.locator('[data-way-day-best]')).toContainText('지금 고른 때가 가장 좋아요');
});

test('가려는 쪽을 고르면 그쪽을 풀이하고, 아쉬우면 먼저 나설 쪽과 더 나은 때를 말한다', async ({
  page,
}) => {
  await openWays(page);
  await page.getByText('일·면접', { exact: true }).click();
  const target = page.getByRole('radiogroup', { name: '가려는 쪽' });
  await target.getByText('남쪽', { exact: true }).click();
  await expect(page.locator('[data-way-answer="south"]')).toContainText('가려는 남쪽');
  await expect(page.locator('[data-way-answer]')).toContainText('가는 길');
  await expect(page.locator('[data-way-day-best]')).toContainText('남쪽으로 가기에는');
  for (const slot of await page.locator('[data-way-slot]').all()) {
    await expect(slot).toContainText('남쪽');
  }
  await target.getByText('정하지 않았어요', { exact: true }).click();
  await expect(page.locator('[data-way-answer]')).not.toContainText('가려는');
});

test('밤중에는 날이 밝은 뒤의 첫 때부터 보이고 지금이라고 하지 않는다', async ({ page }) => {
  await page.clock.setFixedTime(MIDNIGHT);
  await openWays(page);
  await expect(page.locator('[data-way-slot]')).toHaveCount(SLOTS_A_DAY);
  await expect(page.locator('[data-way-answer]')).toContainText('오전 5시 30분~7시 30분');
  await expect(page.getByText('지금', { exact: true })).toHaveCount(0);
});

test('결과 화면에서 열고 돌아와도 사주가 남는다', async ({ page }) => {
  await openResult(page);
  await page.getByRole('button', { name: '방향 고르기 보기' }).click();
  await expect(page.getByRole('heading', { name: '방향 고르기', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: '내 사주로 돌아가기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
});
