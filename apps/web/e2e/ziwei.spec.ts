/**
 * 자미두수 화면 (T14.4, FR-ZW-01~07): 결과 → 명반과 풀이, 두 모드, 시각 모름, 넣지 않은 것, 360px 넘침 없음.
 * 새는 곳은 privacy.spec, 대비·구조는 accessibility.spec에서 본다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { openResult, openZiwei, SAMPLE_ENTRY, switchMode } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;

test.use({ viewport: MOBILE });

/** 접힌 칸을 모두 편다 */
async function openAllDetails(page: Page) {
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
}

/** 문서 가로 넘침(px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 칸 밖으로 넘친 글이 있는 궁 */
async function overflowingPalaces(page: Page): Promise<(string | null)[]> {
  return page
    .locator('[data-palace]')
    .evaluateAll((cells) =>
      cells
        .filter(
          (cell) =>
            cell.scrollWidth > cell.clientWidth + 1 || cell.scrollHeight > cell.clientHeight + 1,
        )
        .map((cell) => cell.getAttribute('data-palace')),
    );
}

test('명반과 명궁 풀이가 나오고, 전문가 모드는 한자를 붙인다. 점수, 360px 넘침 없음', async ({
  page,
}) => {
  await openZiwei(page);
  await expect(page).toHaveTitle('자미두수 — 코도사');
  await expect(page).toHaveURL(/\/ziwei$/);
  await expect(page.locator('[data-ziwei-birth]')).toHaveText('음력 4월 21일');
  await expect(page.locator('[data-ziwei-bureau]')).toHaveCount(0);
  await expect(page.locator('[data-palace]')).toHaveCount(12);
  await expect(page.locator('[data-star]')).toHaveCount(28);
  const life = page.locator('[data-palace="ming"]');
  await expect(life).toHaveAttribute('data-branch', '戌');
  await expect(life.locator('[data-star]')).toHaveText(['으뜸', '정직', '불씨']);
  await expect(page.locator('[data-transform]')).toHaveCount(4);
  await openAllDetails(page);
  await expect(page.locator('[data-fortune-score]')).toContainText(/\d+점/);
  await expect(page.locator('[data-ziwei-area]')).toHaveCount(3);
  await expect(page.locator('[data-score-clue]')).toHaveText(
    '※ 점수는 이 서비스가 정한 기준이에요.',
  );
  expect(await overflowingPalaces(page)).toEqual([]);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await switchMode(page, '전문가 모드');
  await expect(page.locator('[data-ziwei-birth]')).toHaveText('경오년 음력 4월 21일 미시');
  await expect(page.locator('[data-ziwei-bureau]')).toHaveText('토오국 (屋上土)');
  await expect(life.locator('[data-star]')).toHaveText(['자미', '천상', '영성']);
  await expect(life).toContainText('丙戌');
  expect(await overflowingPalaces(page)).toEqual([]);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('때의 흐름: 지금의 열 해와 올해, 다음 해가 나오고, 그림의 칸에도 같은 열 해가 표시된다 (T14.6)', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2026-12-28T09:00:00+09:00'));
  await openZiwei(page);
  const flow = page.locator('[data-ziwei-flow]');
  await expect(flow).toHaveCount(3);
  await expect(flow.first()).toContainText('35~44세 · 2024~2033년');
  await expect(flow.nth(1)).toContainText('2026년 · 37세');
  await expect(flow.nth(2)).toContainText('2027년 · 38세');
  await expect(page.locator('[data-ziwei-decades] [aria-current="true"]')).toContainText('지금');
  await expect(page.locator('[data-cell-ages]')).toHaveCount(9);
  expect(await overflowingPalaces(page)).toEqual([]);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('태어난 시각을 모르면 볼 수 없는 까닭을 알린다', async ({ page }) => {
  await openResult(page, { ...SAMPLE_ENTRY, time: null });
  await page.getByRole('button', { name: '자미두수 보기' }).click();
  await expect(page.locator('[data-ziwei-no-hour]')).toContainText('시각을 모르면 볼 수 없어요');
  await expect(page.locator('[data-palace]')).toHaveCount(0);
  await page.getByRole('link', { name: '내 사주로 돌아가기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
});

test('바로 열면 첫 화면으로 안내한다', async ({ page }) => {
  await page.goto('/ziwei');
  await expect(page.getByRole('heading', { name: '입력한 사주 정보가 없습니다' })).toBeVisible();
});
