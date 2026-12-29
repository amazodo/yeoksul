/**
 * 결과 맨 위의 한눈에 보기와 다음 해의 운 (T18.5): 휴대폰 첫 화면에 세 줄, 자세한 풀이로 가는 링크,
 * 전문가 모드에는 없음, 12월부터 입춘까지의 다음 해, 새해 첫날부터 입춘까지의 이름, PC의 바로가기 두 줄.
 */
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { openResult, switchMode } from './helpers';

/** 화면을 여는 순간을 정하고 결과 화면을 연다 */
async function openAt(page: Page, instant: string) {
  await page.clock.setFixedTime(new Date(instant));
  await openResult(page);
}

/** 주제별 풀이의 해마다의 운 제목 */
function yearHeadings(page: Page) {
  return page.locator('article[data-topic="year"] h3');
}

/** 문서 가로 넘침(px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

test.describe('휴대폰', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('첫 화면에 나는·지금은·오늘은 세 줄이 있고, 줄마다 자세한 풀이로 간다', async ({ page }) => {
    await openAt(page, '2026-12-29T12:00:00+09:00');
    const glance = page.getByRole('region', { name: '한눈에 보기' });
    const rows = glance.getByRole('listitem');
    await expect(rows).toHaveCount(3);
    await expect(rows).toContainText(['나는', '지금은', '오늘은']);
    await expect(rows.nth(0)).toContainText('무쇠처럼 맺고 끊음이 또렷한 사람');
    await expect(rows.nth(2)).toContainText('12월 29일 화요일');
    await expect(rows.nth(2).locator('p').nth(1)).toBeInViewport();
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    await page.screenshot({ path: 'test-results/glance-360.png' });
    // 오늘의 한마디와 해 볼 일은 아래의 '오늘의 운'과 같은 말이다
    const headline = await rows.nth(2).locator('p').nth(1).innerText();
    await expect(page.locator('article[data-moment="day"] [data-headline]')).toHaveText(headline);
    for (const [name, anchor] of [
      ['성격 보기', 'interpretation-personality'],
      ['10년 운 보기', 'daeun-title'],
      ['오늘의 운 보기', 'moment-day'],
    ] as const) {
      await glance.getByRole('link', { name }).click();
      await expect(page.locator(`#${anchor}`)).toBeInViewport();
    }
  });

  test('전문가 모드에는 한눈에 보기가 없고 원국표부터 시작한다', async ({ page }) => {
    await openAt(page, '2026-12-29T12:00:00+09:00');
    await switchMode(page, '전문가 모드');
    await expect(page.getByRole('region', { name: '한눈에 보기' })).toHaveCount(0);
    await expect(page.locator('main h2').first()).toHaveText('원국표');
  });
});

test.describe('다음 해의 운', () => {
  test('11월에는 올해만, 12월에는 다음 해까지 있고, 다음 해를 고르면 되풀이하지 않는다', async ({
    page,
  }) => {
    await openAt(page, '2026-11-30T12:00:00+09:00');
    await expect(yearHeadings(page)).toHaveText(['올해 운 (2026년)']);
    await openAt(page, '2026-12-01T12:00:00+09:00');
    await expect(yearHeadings(page)).toHaveText(['올해 운 (2026년)', '2027년 운']);
    const next = page.locator('article[data-topic="year"][data-year="2027"]');
    await expect(next).toContainText('2월 4일부터 들어오는 운이에요.');
    await expect(next).not.toContainText('올해');
    await page
      .getByRole('navigation', { name: '결과 칸 바로가기' })
      .getByRole('link', { name: '2027년', exact: true })
      .click();
    await expect(next.getByRole('heading')).toBeInViewport();
    await page.getByLabel('보고 싶은 해').selectOption('2027');
    await expect(yearHeadings(page)).toHaveText(['2027년 운']);
  });

  test("새해 첫날부터 입춘까지는 2026년을 '올해'라고 부르지 않고, 입춘이 지나면 2027년이 올해다", async ({
    page,
  }) => {
    await openAt(page, '2027-01-01T00:30:00+09:00');
    await expect(yearHeadings(page)).toHaveText(['2026년 운', '2027년 운']);
    const current = page.locator('article[data-topic="year"][data-year="2026"]');
    await expect(current).toContainText('2월 4일 전까지는 아직 2026년의 운이에요.');
    await expect(current).not.toContainText('올해');
    await openAt(page, '2027-02-05T12:00:00+09:00');
    await expect(yearHeadings(page)).toHaveText(['올해 운 (2027년)']);
  });
});

test('PC에서는 바로가기가 모두 보이고, 눌러도 제목이 가리지 않는다', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 860 });
  await openAt(page, '2026-12-29T12:00:00+09:00');
  const nav = page.getByRole('navigation', { name: '결과 칸 바로가기' });
  for (const link of await nav.getByRole('link').all())
    await expect(link).toBeInViewport({ ratio: 1 });
  await nav.getByRole('link', { name: '건강', exact: true }).click();
  const [bar, heading] = [nav, page.locator('#interpretation-health')];
  await expect(heading).toBeInViewport();
  const [barBox, headingBox] = [await bar.boundingBox(), await heading.boundingBox()];
  expect(headingBox?.y ?? 0).toBeGreaterThanOrEqual((barBox?.y ?? 0) + (barBox?.height ?? 0) - 1);
});
