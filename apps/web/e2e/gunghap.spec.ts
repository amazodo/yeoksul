/**
 * 궁합 화면 (T10.5, FR-GH-01~08): 결과 → 상대 입력 → 궁합 결과, 쉬운·전문가 모드, 시각 모름·같은 성별,
 * 상대 입력 고치기, 궁합 이미지(T10.6, FR-GH-10), 360px 넘침 없음. 새는 곳은 privacy.spec, 새 배포는 deploy-swap.spec,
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
import { IMAGE_WIDTH, makeImage, previewSize, sharedData, stubShare } from './share-helpers';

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

/** 한 사람의 여덟 글자 (해·달·날·시의 천간, 이어서 지지) */
async function partyGlyphs(page: Page, party: '나' | '상대'): Promise<string> {
  const cells = page.getByRole('table', { name: `${party}의 여덟 글자` }).locator('[data-char]');
  const chars = await cells.evaluateAll((items) =>
    items.map((item) => item.getAttribute('data-char') ?? ''),
  );
  return chars.join('');
}

test('쉬운 모드: 두 사람의 여덟 글자 → 필요한 기운 → 풀이 → 각자의 배우자 자리, 점수·개수 없음, 360px 넘침 없음', async ({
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
    '두 사람의 여덟 글자',
    '각자에게 필요한 기운',
    '잘 맞는 점',
    '각자의 배우자 자리',
    '궁합 이미지',
  ]);
  expect(await partyGlyphs(page, '나')).toBe('庚辛庚癸午巳辰未');
  expect(await partyGlyphs(page, '상대')).toMatch(/^戊乙丙.辰卯寅.$/);
  // 두 사람을 부르는 한 줄이 첫 화면에 있고, 풀이로 바로 간다 (T18.7)
  await expect(page.locator('[data-gunghap-line]')).toHaveText(/ 사이$/u);
  await expect(page.locator('[data-gunghap-line]')).toBeInViewport();
  await page.getByRole('link', { name: '잘 맞는 점' }).click();
  await expect(page.getByRole('heading', { name: '잘 맞는 점' })).toBeInViewport();
  await expect(page.locator('[data-needed="mine"] dd')).toHaveText('불');
  await expect(page.locator('[data-needed="partner"] dd')).toHaveText('쇠');
  await expect(page.getByText('궁합은 재미와 참고로 봐 주세요.')).toBeVisible();
  await openAllDetails(page);
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/\d+\s*(점|%)|undefined|null/u);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page.screenshot({ path: 'test-results/gunghap-easy.png', fullPage: true });
});

test('전문가 모드: 비교한 글자가 보이고 카드 ID와 근거는 없으며 360px 넘침 없음 (FR-GH-03, T17.1)', async ({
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
  await expect(fit.locator('[data-gunghap-point]').first()).toBeVisible();
  await expect(page.locator('[data-evidence-card]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(
    /근거|카드 gunghap-|[A-Z]{2}-[A-Z]\d+|[『「]|전문가 모드에서 모두/u,
  );
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page.screenshot({ path: 'test-results/gunghap-expert.png', fullPage: true });
});

test('시각을 모르는 같은 성별의 상대: 빠진 것을 알리고, 배우자 별은 읽지 않는다 (FR-GH-05)', async ({
  page,
}) => {
  await openGunghap(page, { ...PARTNER_ENTRY, time: null, sex: '여' });
  await expect(page.getByText(/^상대의 태어난 시각을 몰라 시의 글자를 빼고/)).toBeVisible();
  expect(await partyGlyphs(page, '상대')).toMatch(/^戊乙丙\?辰卯寅\?$/);
  await expect(page.locator('[data-party="partner"]')).toContainText('달라질 수 있어요');
  await switchMode(page, '전문가 모드');
  const spouse = page.getByRole('region', { name: '각자의 배우자 자리' });
  await expect(spouse).toContainText('여기서는 배우자 자리만 읽었어요');
  await expect(spouse.locator('article')).toHaveCount(2);
  await expect(spouse.locator('article').filter({ hasText: '배우자를 나타내는 기운' })).toHaveCount(
    0,
  );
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
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  // 다시 열면 넣어 둔 상대의 결과가 바로 나온다. 뒤로 가기도 된다
  await page.getByRole('button', { name: '궁합 보기' }).click();
  await expect(page.getByRole('heading', { name: '두 사람의 여덟 글자' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
});

test('궁합 이미지: 서버 요청 없이 만들어 저장하고, 생년월일시는 내 것과 상대 것을 따로 고른다 (T10.6)', async ({
  page,
}) => {
  await stubShare(page, 'none');
  await openGunghap(page);
  const section = page.getByRole('region', { name: '궁합 이미지' });
  const mine = section.getByLabel('내 생년월일시·성별·출생지 넣기');
  const partner = section.getByLabel('상대의 생년월일시·성별·출생지 넣기');
  await expect(mine).not.toBeChecked();
  await expect(partner).not.toBeChecked();
  await expect(section).toContainText('상대에게 먼저 물어보고 공유해 주세요.');
  // 화면이 같은 한자를 이미 받아 두어 글꼴 요청도 없다
  expect(await makeImage(section)).toEqual({ others: [], fonts: 0 });
  await expect(section.getByRole('img')).toHaveAttribute('data-include-birth', '');
  const plain = await previewSize(section);
  expect(plain.width).toBe(IMAGE_WIDTH);
  await expect(section.getByRole('button', { name: '공유하기' })).toHaveCount(0);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    section.getByRole('link', { name: '저장하기' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('kodosa-gunghap.png');
  await download.saveAs('test-results/gunghap-share.png');
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await section.screenshot({ path: 'test-results/gunghap-share-360.png', animations: 'disabled' });
  // 상대 것을 고르면 옛 이미지를 지우고, 그대로 보인다고 알린다
  await partner.check();
  await expect(section.getByRole('img')).toHaveCount(0);
  await expect(section).toContainText('이미지에 그대로 보여요');
  await makeImage(section);
  await expect(section.getByRole('img')).toHaveAttribute('data-include-birth', 'partner');
  expect((await previewSize(section)).height).toBeGreaterThan(plain.height);
  // 상대를 고치러 다녀오면 고른 것이 남지 않는다: 다음 상대에게 이어지지 않게 한다
  await page.getByRole('button', { name: '상대 입력 고치기' }).click();
  await page.getByRole('button', { name: '고치지 않고 돌아가기' }).click();
  await expect(partner).not.toBeChecked();
  await expect(section.getByRole('img')).toHaveCount(0);
});

test('궁합 이미지 공유: 공유 시트에 PNG 하나와 제목만 가고, 만들지 못하면 까닭이 보인다 (T10.6)', async ({
  page,
}) => {
  await stubShare(page, 'ok');
  await openGunghap(page);
  const section = page.getByRole('region', { name: '궁합 이미지' });
  await makeImage(section);
  await section.getByRole('button', { name: '공유하기' }).click();
  await expect
    .poll(() => sharedData(page))
    .toEqual({
      names: ['kodosa-gunghap.png'],
      types: ['image/png'],
      title: '코도사 궁합',
      text: null,
      url: null,
    });
  await page.evaluate(() => {
    HTMLCanvasElement.prototype.toBlob = function (callback: BlobCallback) {
      callback(null);
    };
  });
  await section.getByRole('button', { name: '이미지 만들기' }).click();
  await expect(section).toHaveAttribute('data-share-error', 'png');
  await expect(section.getByRole('alert')).toHaveText(
    '이미지를 만들지 못했어요. 다시 눌러 주세요. (PNG 만들기 실패)',
  );
});
