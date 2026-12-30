/** 이 기기에 기억하기 (T18.4, FR-IN-08): 켠 사람의 사주만 남고, 다시 열면 채워지고, 지울 수 있다 */
import type { Page } from '@playwright/test';

import { REMEMBERED_ENTRY_KEY } from '../src/features/birth-form/remembered-entry';

import { expect, test } from './fixtures';
import {
  PARTNER_ENTRY,
  fillBirth,
  fillDateTimeSex,
  openPartnerForm,
  openResult,
  waitForHydration,
} from './helpers';

/** 작은 휴대폰 화면 (FR-IN-07) */
const MOBILE = { width: 360, height: 640 } as const;

/** 해외 입력의 날짜와 시각 */
const OVERSEAS = { year: '1990', month: '6', day: '15', time: '14:30', sex: '여' } as const;

test.use({ viewport: MOBILE });

/** 기억하기 체크 */
const checkbox = (page: Page) => page.getByLabel('이 기기에 기억하기');
/** 지우기 단추 */
const clearButton = (page: Page) => page.getByRole('button', { name: '기억한 내용 지우기' });

/** 브라우저에 남은 사주 입력 (없으면 null) */
async function storedEntry(page: Page): Promise<string | null> {
  return page.evaluate((key) => localStorage.getItem(key), REMEMBERED_ENTRY_KEY);
}

/** 첫 화면을 열어 폼을 채우고, 켜고, 결과까지 본다 */
async function rememberSample(page: Page) {
  await page.goto('/');
  await waitForHydration(page);
  await fillBirth(page);
  await checkbox(page).check();
  await expect(page.getByText('사주 보기를 누르면 기억해요.')).toBeVisible();
  expect(await storedEntry(page)).toBeNull();
  await submit(page);
}

/** 사주 보기를 누르고 결과를 기다린다 */
async function submit(page: Page) {
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
}

/** 첫 화면의 칸이 대표 사례로 채워져 있는지 */
async function expectFilled(page: Page) {
  await expect(page.getByLabel('태어난 해')).toHaveValue('1990');
  await expect(page.getByLabel('태어난 시 (0~23시)')).toHaveValue('14');
  await expect(page.getByRole('radio', { name: '여' })).toBeChecked();
  await expect(page.getByRole('combobox', { name: '출생지' })).toHaveValue('서울특별시 종로구');
}

/** 첫 화면의 칸이 비어 있는지 */
async function expectEmpty(page: Page) {
  await expect(page.getByLabel('태어난 해')).toHaveValue('');
  await expect(page.getByRole('combobox', { name: '출생지' })).toHaveValue('');
  await expect(checkbox(page)).not.toBeChecked();
  await expect(clearButton(page)).toHaveCount(0);
}

test('처음에는 꺼져 있고, 끈 채로 보면 남지 않는다', async ({ page }) => {
  await openResult(page);
  expect(await storedEntry(page)).toBeNull();
  await page.reload();
  await expect(page.getByRole('heading', { name: '입력한 사주 정보가 없습니다' })).toBeVisible();
  await page.getByRole('link', { name: '사주 입력하기' }).click();
  await expectEmpty(page);
});

test('켜고 보면 새로 고쳐도 결과가 뜨고, 다시 열면 칸이 채워져 있다', async ({ page }) => {
  await rememberSample(page);
  await page.reload();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  await page.goto('/');
  await expectFilled(page);
  await expect(checkbox(page)).toBeChecked();
  await expect(clearButton(page)).toBeInViewport();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await submit(page);
});

test('켜 두면 궁합·자미두수·집 살펴보기 주소를 바로 열어도 내 사주로 시작한다', async ({
  page,
}) => {
  await rememberSample(page);
  await page.goto('/gunghap');
  await expect(page.getByRole('heading', { name: '궁합 — 상대의 사주 입력' })).toBeVisible();
  await page.goto('/ziwei');
  await expect(page.getByRole('heading', { name: '자미두수', level: 1 })).toBeVisible();
  await page.goto('/house');
  await expect(page.getByRole('main')).toContainText('1990');
});

test('해외에서 태어난 사람도 나라, 시간대, 직접 고친 경도까지 되살아난다', async ({ page }) => {
  await page.goto('/');
  await waitForHydration(page);
  await fillDateTimeSex(page, OVERSEAS);
  await page.getByRole('radiogroup', { name: '출생지 지역' }).getByText('해외').click();
  await page.getByLabel('나라').selectOption({ label: '미국' });
  await page.getByLabel('시간대').selectOption('America/Chicago');
  await page.getByLabel('경도', { exact: true }).fill('88.12');
  await checkbox(page).check();
  await submit(page);
  await page.reload();
  await expect(page.getByText(/미국 · Chicago/).first()).toBeVisible();
  await page.goto('/');
  await expect(page.getByLabel('시간대')).toHaveValue('America/Chicago');
  await expect(page.getByLabel('경도', { exact: true })).toHaveValue('88.12');
});

test('지우기를 누르면 저장소와 칸이 함께 비고, 다시 열어도 비어 있다', async ({ page }) => {
  await rememberSample(page);
  await page.goto('/');
  await expectFilled(page);
  await clearButton(page).click();
  expect(await storedEntry(page)).toBeNull();
  await expectEmpty(page);
  await expect(page.getByText('기억한 내용을 지웠어요.')).toBeFocused();
  await expect(page.getByRole('button', { name: '생년월일 먼저 넣기 (궁합)' })).toBeVisible();
  await page.reload();
  await waitForHydration(page);
  await expectEmpty(page);
});

test('체크를 끄면 바로 지우고 칸은 그대로 두며, 다시 켜면 바로 기억한다', async ({ page }) => {
  await rememberSample(page);
  await page.goto('/');
  await expectFilled(page);
  await checkbox(page).uncheck();
  expect(await storedEntry(page)).toBeNull();
  await expect(page.getByText('기억한 내용을 지웠어요.')).toBeVisible();
  await expect(page.getByLabel('태어난 해')).toHaveValue('1990');
  await checkbox(page).check();
  await expect(page.getByText('기억한 내용을 지웠어요.')).toHaveCount(0);
  expect(await storedEntry(page)).toContain('1990');
});

test('칸을 고친 뒤 켜면 사주 보기를 누를 때 새 값으로 기억한다', async ({ page }) => {
  await openResult(page);
  await page.getByRole('banner').getByRole('link', { name: '코도사' }).click();
  await page.getByLabel('태어난 해').fill('1991');
  await checkbox(page).check();
  expect(await storedEntry(page)).toBeNull();
  await submit(page);
  expect(await storedEntry(page)).toContain('1991');
});

test('기억한 뒤 다른 사람의 사주를 봐도 내 사주가 남고, 바꾸기를 켜면 바뀐다', async ({ page }) => {
  await rememberSample(page);
  await page.goto('/');
  await expectFilled(page);
  const replace = page.getByLabel('지금 넣은 사주로 바꿔 기억하기');
  await expect(replace).toHaveCount(0);
  await page.getByLabel('태어난 해').fill('1962');
  await expect(page.getByText('먼저 기억한 사주는 그대로 두고')).toBeVisible();
  await submit(page);
  await page.goto('/');
  await expectFilled(page);
  await page.getByLabel('태어난 해').fill('1962');
  await replace.check();
  await submit(page);
  await page.goto('/');
  await expect(page.getByLabel('태어난 해')).toHaveValue('1962');
  await expect(replace).toHaveCount(0);
});

test('켜 두어도 궁합 상대의 정보는 남기지 않는다 (FR-GH-09)', async ({ page }) => {
  await rememberSample(page);
  await openPartnerForm(page);
  await fillBirth(page, PARTNER_ENTRY);
  await page.getByRole('button', { name: '두 사주 견주기' }).click();
  await expect(page.getByRole('heading', { name: '두 사람의 여덟 글자' })).toBeVisible();
  const stored = await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]));
  expect(stored).toContain('1990');
  expect(stored).not.toMatch(/1988|해운대/);
});

test('깨진 값이 남아 있으면 버리고 빈 폼으로 연다', async ({ page }) => {
  await page.addInitScript((key) => {
    localStorage.setItem(key, '{"year":"1990","month":');
  }, REMEMBERED_ENTRY_KEY);
  await page.goto('/');
  await waitForHydration(page);
  await expectEmpty(page);
  expect(await storedEntry(page)).toBeNull();
});

test('저장이 막힌 브라우저에서는 켜지지 않는 까닭을 알리고, 사주는 그대로 볼 수 있다', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('막힘', 'QuotaExceededError');
    };
  });
  await page.goto('/');
  await waitForHydration(page);
  await fillBirth(page);
  // check()는 켜진 상태까지 확인하므로, 켜지지 않는 것을 보려면 누르기만 한다
  await checkbox(page).click();
  await expect(page.getByText('이 브라우저에서는 기억할 수 없어요.')).toBeVisible();
  await expect(checkbox(page)).not.toBeChecked();
  await submit(page);
});
