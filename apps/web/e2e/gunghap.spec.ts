/**
 * 궁합 화면 (T10.5, FR-GH-01~08): 결과 → 상대 입력 → 궁합 결과, 쉬운·전문가 모드, 시각 모름·같은 성별,
 * 상대 입력 고치기, 360px 넘침 없음. 새는 곳은 privacy.spec, 새 배포는 deploy-swap.spec,
 * 대비·구조는 accessibility.spec에서 본다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import {
  fillBirth,
  openGunghap,
  openPartnerForm,
  openResult,
  PARTNER_ENTRY,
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

/** 접힌 칸을 모두 펼친다 */
async function openAllDetails(page: Page) {
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
}

/** 화면의 칸 제목 차례 */
async function sectionTitles(page: Page): Promise<string[]> {
  return page.locator('main h2').allTextContents();
}

/** 한 사람의 원국표 글자 (시·일·월·연의 천간과 지지) */
async function partyGlyphs(page: Page, party: '나' | '상대'): Promise<string> {
  const table = page.getByRole('table', { name: `${party}의 사주 원국표` });
  const glyphs = table.locator('tbody tr:not([data-detail]) td > span:first-child');
  return (await glyphs.allTextContents()).join('');
}

test('쉬운 모드: 두 원국표 → 필요한 기운 → 풀이 → 각자의 배우자 자리, 점수·개수 없음, 360px 넘침 없음', async ({
  page,
}) => {
  await openResult(page);
  await openPartnerForm(page);
  await expect(page).toHaveTitle('궁합 — 코도사');
  await expect(page.getByText('상대에게 알리고 넣어 주세요.')).toBeVisible();
  // 다른 사람의 생일이라 브라우저가 내 생일을 채우지 않게 한다
  await expect(page.getByLabel('태어난 해')).toHaveAttribute('autocomplete', 'off');
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await fillBirth(page, PARTNER_ENTRY);
  await page.getByRole('button', { name: '두 사주 견주기' }).click();
  await expect(page.getByRole('heading', { name: '궁합', exact: true })).toBeFocused();
  expect(await sectionTitles(page)).toEqual([
    '두 사람의 원국표',
    '각자에게 필요한 기운',
    '잘 맞는 점',
    '각자의 배우자 자리',
  ]);
  expect(await partyGlyphs(page, '나')).toBe('癸庚辛庚未辰巳午');
  expect(await partyGlyphs(page, '상대')).toMatch(/^.丙乙戊.寅卯辰$/);
  await expect(page.locator('[data-needed="mine"] dd')).toHaveText('화(火)');
  await expect(page.locator('[data-needed="partner"] dd')).toHaveText('금(金)');
  await expect(page.getByText('궁합은 재미와 참고로 봐 주세요.')).toBeVisible();
  await openAllDetails(page);
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/\d+\s*(점|%)|undefined|null/u);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page.screenshot({ path: 'test-results/gunghap-easy.png', fullPage: true });
});

test('전문가 모드: 비교한 글자·카드 ID·자료 ID가 보이고 360px 넘침 없음 (FR-GH-03·07)', async ({
  page,
}) => {
  // 상대 일지 亥: 나 辰과 원진 (이름만 보인다)
  await openGunghap(page, { ...PARTNER_ENTRY, year: '1980', month: '1', day: '3' });
  await expect(page.getByRole('region', { name: '비교한 글자' })).toHaveCount(0);
  await expect(page.getByText('원진')).toHaveCount(0);
  await switchMode(page, '전문가 모드');
  const letters = page.getByRole('region', { name: '비교한 글자' });
  await expect(letters).toContainText('나 辰 · 상대 亥: 합·충·형 없음');
  await expect(letters).toContainText('원진 (이름만 보이고 풀이하지 않아요)');
  await expect(letters).toContainText('나 庚 · 상대 乙: 천간합 → 금(金)');
  const fit = page.getByRole('region', { name: '잘 맞는 점' });
  await expect(fit.locator('[data-evidence-card="gunghap-day-stem-combination"]')).toBeVisible();
  for (const point of await page.locator('[data-gunghap-point]').all()) {
    await expect(point).toContainText(/카드 gunghap-\S+.* · 자료 [A-Z]{2}-[A-Z]\d+/u);
  }
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page.screenshot({ path: 'test-results/gunghap-expert.png', fullPage: true });
});

test('시각을 모르는 같은 성별의 상대: 빠진 것을 알리고, 배우자 별은 읽지 않는다 (FR-GH-05)', async ({
  page,
}) => {
  await openGunghap(page, { ...PARTNER_ENTRY, time: null, sex: '여' });
  await expect(page.getByText(/^상대의 태어난 시각을 몰라 시주를 빼고/)).toBeVisible();
  expect(await partyGlyphs(page, '상대')).toMatch(/^\?丙乙戊\?寅卯辰$/);
  await expect(page.locator('[data-party="partner"]')).toContainText('달라질 수 있어요');
  await switchMode(page, '전문가 모드');
  const spouse = page.getByRole('region', { name: '각자의 배우자 자리' });
  await expect(spouse).toContainText('여기서는 배우자 자리만 읽었어요');
  await expect(spouse.locator('[data-evidence-card*="spouse-star"]')).toHaveCount(0);
  await page.screenshot({ path: 'test-results/gunghap-hour-unknown.png', fullPage: true });
});

test('빈칸으로 누르면 까닭이 보이고, 상대를 고치거나 내 사주로 돌아가도 입력이 남는다', async ({
  page,
}) => {
  await openResult(page);
  await openPartnerForm(page);
  await page.getByRole('button', { name: '두 사주 견주기' }).click();
  const invalid = page.getByText('빨간 글이 있는 칸을 확인해 주세요');
  await expect(invalid).toBeVisible();
  await expect(page.getByText('상대의 성별을 고르세요.')).toBeVisible();
  await expect(page.getByLabel('태어난 해')).toBeFocused();
  await fillBirth(page, PARTNER_ENTRY);
  await expect(invalid).toHaveCount(0);
  await page.getByRole('button', { name: '두 사주 견주기' }).click();
  await page.getByRole('button', { name: '상대 입력 고치기' }).click();
  await expect(page.getByLabel('태어난 해')).toHaveValue('1988');
  await page.getByLabel('태어난 해').fill('1980');
  await page.getByRole('button', { name: '고치지 않고 돌아가기' }).click();
  expect(await partyGlyphs(page, '상대')).toContain('丙');
  await page.getByRole('link', { name: '내 사주로 돌아가기' }).click();
  await expect(page.getByRole('heading', { name: '사주 원국' })).toBeVisible();
  // 다시 열면 넣어 둔 상대의 결과가 바로 나온다. 뒤로 가기도 된다
  await page.getByRole('button', { name: '궁합 보기' }).click();
  await expect(page.getByRole('heading', { name: '두 사람의 원국표' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { name: '사주 원국' })).toBeVisible();
});
