import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { fillDateTimeSex, switchMode } from './helpers';

/** 1990-06-15 14:30 여 (출생지는 해외로 따로 고른다) */
const ENTRY = { year: '1990', month: '6', day: '15', time: '14:30', sex: '여' } as const;
const MOBILE_WIDTH = 360;

/** 출생지 지역을 해외로 바꾸고 나라 목록이 나올 때까지 기다린다 */
async function chooseOverseas(page: Page) {
  await page.getByRole('radiogroup', { name: '출생지 지역' }).getByText('해외').click();
  await expect(page.getByLabel('나라')).toBeVisible();
}

test('해외 출생: 나라 → 시간대(대표 도시) → 경도를 골라 결과까지 (FR-IN-05)', async ({ page }) => {
  await page.setViewportSize({ width: MOBILE_WIDTH, height: 800 });
  await page.goto('/');
  await fillDateTimeSex(page, ENTRY);
  await chooseOverseas(page);
  await page.getByLabel('나라').selectOption({ label: '미국' });
  // 나라를 고르면 첫 시간대(뉴욕)와 그 대표 도시 경도가 들어간다
  await expect(page.getByLabel('시간대')).toHaveValue('America/New_York');
  await expect(page.getByLabel('경도', { exact: true })).toHaveValue('74.01');
  await expect(page.getByRole('radio', { name: '서경' })).toBeChecked();
  await page.getByLabel('시간대').selectOption('America/Los_Angeles');
  await expect(page.getByLabel('경도', { exact: true })).toHaveValue('118.24');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
  await page.screenshot({ path: 'test-results/overseas-360.png', fullPage: true });
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  await expect(page.getByText(/미국 · Los Angeles/).first()).toBeVisible();
  await switchMode(page, '전문가 모드');
  await expect(page.getByText(/UTC-08:00 \(America\/Los_Angeles\)/)).toBeVisible();
  await expect(page.getByText(/서경 118\.24°/).first()).toBeVisible();
});

test('해외 출생 칸 확인: 나라를 고르지 않으면 알리고, 경도가 틀리면 고치게 한다 (FR-IN-06)', async ({
  page,
}) => {
  await page.goto('/');
  await fillDateTimeSex(page, ENTRY);
  await chooseOverseas(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByText('태어난 나라를 고르세요.')).toBeVisible();
  await page.getByLabel('나라').selectOption({ label: '일본' });
  await expect(page.getByText('태어난 나라를 고르세요.')).toBeHidden();
  await expect(page.getByText(/^시간대 Tokyo · /)).toBeVisible();
  await page.getByLabel('경도', { exact: true }).fill('190');
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByText('경도는 0~180 사이 숫자로 넣으세요. (예: 74.01)')).toBeVisible();
});

test('해외 출생 안내: 1970년 이전 합쳐진 시간대, 음력 기준, 남반구 월주와 조후 (결과 화면까지)', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('radiogroup', { name: '달력' }).getByText('음력').click();
  await fillDateTimeSex(page, { ...ENTRY, year: '1965' });
  await chooseOverseas(page);
  await page.getByLabel('나라').selectOption({ label: '오스트레일리아' });
  const notes = page.getByRole('note');
  await expect(notes).toContainText('1970년 이전 출생은 같은 시간대로 합쳐진 대표 도시');
  await expect(notes).toContainText('한국 음력(한국천문연구원) 기준');
  await expect(notes).toContainText('남반구 출생도 월주를 뒤집지 않아요');
  await page.getByText('당시 표준시 직접 정하기 (전문가)').click();
  await page.getByLabel('당시 표준시').selectOption({ label: 'UTC+10:00 (서머타임 없음)' });
  await expect(page.getByLabel('당시 표준시')).toHaveValue('600');
  await expect(notes).toContainText('양력 날짜를 알면 양력으로 넣는 것이 가장 정확해요');
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  // 결과 화면도 한국 음력 기준임을 밝히고, 조후는 북반구 계절로 본 값이라고 알린다 (T7.5 RV-015·016)
  await expect(page.getByText(/음력\(한국 음력 기준\) 1965년/).first()).toBeVisible();
  await switchMode(page, '전문가 모드');
  await expect(page.getByRole('region', { name: '강약과 용신' })).toContainText('북반구 계절');
});

// 02:59(뉴욕): 전이 전 오프셋이면 지방평균태양시 03:03(寅시), 바뀐 오프셋이면 02:03(丑시)이라 시주가 갈린다
test('서머타임으로 건너뛴 시각의 해외 출생은 다른 해석을 안내한다', async ({ page }) => {
  await page.goto('/');
  await fillDateTimeSex(page, { year: '2021', month: '3', day: '14', time: '02:59', sex: '남' });
  await chooseOverseas(page);
  await page.getByLabel('나라').selectOption({ label: '미국' });
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  const notice = page.getByRole('region', { name: '태어난 때에 따라 사주가 달라질 수 있어요' });
  await expect(notice).toContainText('서머타임이 시작하거나 끝나던 때');
  await expect(notice).toContainText('같은 시계 시각을');
});

test('첫 화면 묶음에는 해외 시간대 표가 없고, 해외를 고르면 모든 시간대를 한 묶음으로 받는다 (NFR-PRIV-01)', async ({
  page,
}) => {
  const scripts: { url: string; body: string }[] = [];
  const urls: string[] = [];
  page.on('request', (request) => urls.push(request.url()));
  page.on('response', async (response) => {
    if (!response.url().endsWith('.js')) return;
    scripts.push({ url: response.url(), body: await response.text().catch(() => '') });
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(scripts.some((script) => script.body.includes('America/Sao_Paulo'))).toBe(false);
  await chooseOverseas(page);
  await page.getByLabel('나라').selectOption({ label: '미국' });
  await page.getByLabel('시간대').selectOption('America/Chicago');
  await page.waitForLoadState('networkidle');
  expect(scripts.some((script) => script.body.includes('America/Sao_Paulo'))).toBe(true);
  expect(urls.filter((url) => /New_York|Chicago|America|zone/i.test(url))).toEqual([]);
});
