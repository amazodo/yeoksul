/**
 * 이름 풀이 화면 (T11.4~T11.10, FR-NM-01~14): 첫 화면이나 결과 → 이름 입력 → 종합 풀이, 한자 고르기, 보는 방식 바꾸기,
 * 바람마다의 이름 추천, 한글이 아닌 입력, 참고, 360px 넘침 없음. 새는 곳은 privacy.spec, 대비·구조는 accessibility.spec에서 본다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import {
  addNamingPerson,
  openNaming,
  openNamingFromHome,
  PARTNER_ENTRY,
  readName,
  SAMPLE_ENTRY,
  switchMode,
} from './helpers';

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

/** 접힌 칸을 모두 편다 */
async function openAllDetails(page: Page) {
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
}

test('이름을 읽으면 점수와 종합 풀이가 나오고, 보는 방식을 바꾸면 ㅎ의 오행이 달라진다. 360px 넘침 없음', async ({
  page,
}) => {
  await openNaming(page, '홍', '길동');
  await expect(page).toHaveTitle('작명·이름 풀이 — 코도사');
  await expect(page).toHaveURL(/\/naming$/);
  expect(await soundElements(page)).toEqual(['water', 'wood', 'fire']);
  await expect(page.locator('[data-name-report] [data-fortune-score]')).toContainText(/\d+점/);
  await expect(page.locator('[data-name-block="flow"]')).toContainText('홍·길 — 물과 나무');
  await page.getByText('요즘 작명소', { exact: true }).click();
  expect(await soundElements(page)).toEqual(['earth', 'wood', 'fire']);
  await expect(page.locator('[data-name-block="flow"]')).toContainText('홍·길 — 나무와 흙');
  await openAllDetails(page);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('한자를 고르면 뜻과 네 시기의 수가 나온다', async ({ page }) => {
  await openNaming(page, '김', '건우');
  await expect(page.locator('[data-name-block="numbers"]')).toHaveCount(0);
  await page.getByLabel('건', { exact: true }).selectOption('健');
  await page.getByLabel('우', { exact: true }).selectOption('宇');
  await expect(page.locator('[data-name-block="meaning"]')).toContainText('굳셀 건');
  await expect(page.locator('[data-name-number]')).toHaveCount(4);
  await expect(page.locator('[data-name-number="17"]')).toContainText('초년');
  await openAllDetails(page);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('바람과 사람을 골라 이름을 추천받고, 고른 이름의 풀이를 본다', async ({ page }) => {
  await openNaming(page, '김', '');
  await expect(page.locator('[data-name-report]')).toHaveCount(0);
  await expect(page.locator('[data-candidate]')).toHaveCount(5);
  await page.getByText('배움과 슬기', { exact: true }).click();
  await page.getByText('딸', { exact: true }).click();
  await expect(page.locator('[data-name-candidates="wisdom"]')).toBeVisible();
  await page.getByRole('button', { name: /개 더 보기/ }).click();
  await page.getByRole('button', { name: '김지혜 풀이 보기' }).click();
  await expect(page.locator('[data-name-top]')).toBeFocused();
  await expect(page.getByLabel('이름', { exact: true })).toHaveValue('지혜');
  await expect(page.locator('[data-name-block="meaning"]')).toContainText('이름 그대로 슬기롭기를');
});

test('이름을 비우면 추천과 어울리는 첫소리만 나오고, 긴 이름도 넘치지 않는다', async ({ page }) => {
  await openNaming(page, '김', '');
  await expect(page.locator('[data-name-sounds]')).toHaveCount(0);
  await page.locator('[data-sound-suggestions] summary').click();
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

test('근거와 카드 ID는 참고에만 있고, 돌아가면 내 사주가 그대로 있다', async ({ page }) => {
  await openNaming(page, '이', '도윤');
  await switchMode(page, '전문가 모드');
  await expect(page.locator('[data-name-report]')).not.toContainText(/DV-D|상극|해례본/);
  await page.locator('[data-reference] summary').click();
  await expect(page.locator('[data-evidence-card]').first()).toContainText('naming-');
  await page.getByRole('link', { name: '내 사주로 돌아가기' }).click();
  await expect(page.getByRole('heading', { name: '사주 원국' })).toBeVisible();
});

test('첫 화면에서 사주 없이 열어 이름을 추천받고 풀이를 본다. 바로 열어도 같은 화면이다', async ({
  page,
}) => {
  await openNamingFromHome(page);
  await expect(page.locator('[data-no-saju]')).toBeVisible();
  await readName(page, '김', '');
  await expect(page.locator('[data-candidate]')).toHaveCount(5);
  await expect(page.locator('[data-name-result]')).not.toContainText('사주');
  await page
    .getByRole('button', { name: /풀이 보기$/ })
    .first()
    .click();
  await expect(page.locator('[data-name-report] [data-fortune-score]')).toContainText(/\d+점/);
  await expect(page.locator('[data-name-number]')).toHaveCount(4);
  for (const id of ['saju', 'match', 'family', 'direction']) {
    await expect(page.locator(`[data-name-block="${id}"]`)).toHaveCount(0);
  }
  await openAllDetails(page);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page.getByRole('link', { name: '첫 화면으로' }).click();
  await expect(page.getByRole('button', { name: '사주 보기' })).toBeVisible();
  await page.goto('/naming');
  await expect(page.locator('[data-no-saju]')).toBeVisible();
});

test('사주를 보고 오면 이름 주인으로 쓰고, 타고난 사주와 이름을 묶어 풀며 필요한 기운을 담은 이름부터 보인다 (T11.9)', async ({
  page,
}) => {
  await openNaming(page, '김', '건우');
  await expect(page.locator('[data-name-top]')).toBeFocused();
  const owner = page.locator('[data-name-person="owner"]');
  await expect(owner).toContainText('1990년 5월 15일');
  await expect(owner).toContainText('앞에서 본 사주');
  await expect(page.locator('[data-element-count]')).toHaveCount(5);
  await expect(page.locator('[data-name-block="match"]')).toContainText('필요한 기운');
  await expect(page.locator('[data-name-block="match"]')).toContainText('성향과 울림');
  await expect(page.locator('[data-name-block="family"]')).toHaveCount(0);
  await expect(page.locator('[data-candidate]').first().locator('[data-carries]')).toBeVisible();
  await page.getByRole('button', { name: '이름 주인: 사주 빼기' }).click();
  await expect(page.locator('[data-name-block="saju"]')).toHaveCount(0);
  await expect(page.locator('[data-name-report]')).toBeVisible();
  await page.getByRole('button', { name: '어머니: 앞에서 본 사주 쓰기' }).click();
  await expect(page.locator('[data-name-parent="mother"]')).toBeVisible();
  await page.getByRole('button', { name: '이름 주인: 앞에서 본 사주 쓰기' }).click();
  await expect(page.locator('[data-name-block="saju"]')).toBeVisible();
});

test('아기 사주 없이 부모님의 사주와 이름만 넣어도 담으면 좋은 기운과 풀이가 나온다. 적어 둔 이름은 남는다 (T11.10)', async ({
  page,
}) => {
  await openNamingFromHome(page);
  await page.getByLabel('성', { exact: true }).fill('박');
  await page.getByLabel('아버지 이름').fill('건호');
  await addNamingPerson(page, '아버지', PARTNER_ENTRY);
  await addNamingPerson(page, '어머니', { ...SAMPLE_ENTRY, time: null });
  await expect(page.getByLabel('성', { exact: true })).toHaveValue('박');
  await expect(page.getByLabel('아버지 이름')).toHaveValue('건호');
  await page.getByRole('button', { name: '이름 보기' }).click();
  await expect(page.locator('[data-name-block="direction"]')).toContainText('기운을 담으면');
  await expect(page.locator('[data-name-scarce]')).toContainText('두 분의 사주를 보면');
  await readName(page, '박', '건우');
  await expect(page.locator('[data-name-parent="father"]')).toContainText("'건' 글자가 함께");
  await expect(page.locator('[data-name-parent="mother"]')).toBeVisible();
  await expect(page.locator('[data-name-block="saju"]')).toHaveCount(0);
  await openAllDetails(page);
  await expect(page.locator('[data-reference]')).toContainText('부모님과의 어울림');
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('사람의 사주 입력을 그만두면 그대로 돌아오고, 부모 이름이 한글이 아니면 알린다 (T11.10)', async ({
  page,
}) => {
  await openNamingFromHome(page);
  await page.getByRole('button', { name: '아버지: 사주 넣기' }).click();
  await expect(page.getByRole('radiogroup', { name: '성별' })).toHaveCount(0);
  await page.getByRole('button', { name: '이 사주로 함께 보기' }).click();
  await expect(page.getByText('빨간 글이 있는 칸을 확인해 주세요')).toBeVisible();
  await page.getByRole('button', { name: '넣지 않고 돌아가기' }).click();
  await expect(page.getByRole('button', { name: '아버지: 사주 넣기' })).toBeFocused();
  await page.getByLabel('어머니 이름').fill('Kim');
  await readName(page, '김', '건우');
  await expect(page.getByText(/성을 빼고 한글 네 글자까지/)).toBeVisible();
  await expect(page.locator('[data-name-result]')).toHaveCount(0);
});
