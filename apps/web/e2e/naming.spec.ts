/**
 * 이름 풀이 화면 (T11.4, FR-NM-01~06): 결과 → 이름 입력 → 소리와 풀이, 보는 방식 바꾸기, 이름 없이 첫소리만,
 * 한글이 아닌 입력, 전문가 모드, 360px 넘침 없음. 새는 곳은 privacy.spec, 대비·구조는 accessibility.spec에서 본다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { openNaming, readName, switchMode } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;

test.use({ viewport: MOBILE });

/** 문서 가로 넘침(px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 글자마다의 오행 */
async function soundElements(page: Page): Promise<(string | null)[]> {
  return page
    .locator('[data-name-sounds] [data-sound]')
    .evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-sound')));
}

/** 나온 풀이 카드 */
async function pointIds(page: Page): Promise<(string | null)[]> {
  return page
    .locator('[data-name-point]')
    .evaluateAll((items) => items.map((item) => item.getAttribute('data-name-point')));
}

test('이름을 읽고, 보는 방식을 바꾸면 ㅎ의 오행이 달라진다. 점수 없음, 360px 넘침 없음', async ({
  page,
}) => {
  await openNaming(page, '홍', '길동');
  await expect(page).toHaveTitle('이름 풀이 — 코도사');
  await expect(page).toHaveURL(/\/naming$/);
  expect(await soundElements(page)).toEqual(['water', 'wood', 'fire']);
  expect((await pointIds(page))[0]).toBe('naming-flow-generating');
  await page.getByText('요즘 작명소', { exact: true }).click();
  expect(await soundElements(page)).toEqual(['earth', 'wood', 'fire']);
  expect((await pointIds(page))[0]).toBe('naming-flow-mixed');
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  expect(await page.locator('main').innerText()).not.toMatch(/\d+\s?점|\d+%/);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('이름을 비우면 참고할 첫소리만 나오고, 긴 이름도 넘치지 않는다', async ({ page }) => {
  await openNaming(page, '김', '');
  await expect(page.locator('[data-name-sounds]')).toHaveCount(0);
  await expect(page.locator('[data-suggested]').first()).toBeVisible();
  await readName(page, '남궁', '가나다라');
  expect(await soundElements(page)).toHaveLength(6);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('한글이 아니면 까닭을 알리고, 고치면 읽는다', async ({ page }) => {
  await openNaming(page, '김', '');
  await readName(page, '金', '민 수');
  await expect(page.getByText('성을 한글 한두 글자로 넣어 주세요.')).toBeVisible();
  await expect(page.getByText(/빈칸 없이 한글 네 글자까지/)).toBeVisible();
  await expect(page.getByLabel('성', { exact: true })).toHaveAttribute('aria-invalid', 'true');
  await readName(page, '김', '민수');
  await expect(page.getByText('성을 한글 한두 글자로 넣어 주세요.')).toHaveCount(0);
  expect(await soundElements(page)).toEqual(['wood', 'earth', 'metal']);
});

test('전문가 모드는 원문 요약과 카드 ID를 보이고, 돌아가면 내 사주가 그대로 있다', async ({
  page,
}) => {
  await openNaming(page, '이', '도윤');
  await expect(page.locator('[data-evidence-card]').first()).toBeHidden();
  await switchMode(page, '전문가 모드');
  await expect(page.locator('[data-evidence-card]').first()).toBeVisible();
  await expect(page.locator('[data-name-point]').first()).toContainText('상');
  await page.getByRole('link', { name: '내 사주로 돌아가기' }).click();
  await expect(page.getByRole('heading', { name: '사주 원국' })).toBeVisible();
});
