/**
 * 첫 화면 (T16.1): 윤도가 오늘의 일진에 멈추는지, 메뉴에서 모든 화면으로 가는지, 사주가 있어야 하는 화면은
 * 입력 칸으로 데려가는지, 머리글 메뉴로 옮겨도 사주가 남는지. 대비·구조·넘침은 accessibility.spec에서 본다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { openResult, waitForHydration } from './helpers';

const DESKTOP = { width: 1280, height: 800 } as const;
/** 병자일 */
const TODAY = new Date('2026-12-28T12:00:00+09:00');

/** 고리의 글자가 윤도 맨 위 가운데에 얼마나 가까운지 (너비에 견준 가로 거리)와 위쪽 절반인지 */
async function placeOf(page: Page, char: string) {
  const dial = page.getByTestId('ganji-dial');
  const [frame, glyph] = await Promise.all([
    dial.boundingBox(),
    dial.getByText(char, { exact: true }).boundingBox(),
  ]);
  if (frame === null || glyph === null) throw new Error(`글자를 찾지 못했습니다: ${char}`);
  const offset = glyph.x + glyph.width / 2 - (frame.x + frame.width / 2);
  return {
    offCenter: Math.round((Math.abs(offset) / frame.width) * 100),
    upper: glyph.y < frame.y + frame.height / 2,
  };
}

test('윤도가 돌아 오늘의 일진에 멈추고, 오늘을 글로도 알린다', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.clock.setFixedTime(TODAY);
  await page.goto('/');
  for (const char of ['丙', '子']) {
    await expect.poll(() => placeOf(page, char)).toEqual({ offCenter: 0, upper: true });
  }
  await expect(page.getByText('오늘 12월 28일은 병자일')).toBeVisible();
});

test('움직임을 줄이는 설정이면 돌지 않고 바로 오늘을 가리킨다', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.setFixedTime(TODAY);
  await page.goto('/');
  await waitForHydration(page);
  const ring = page.getByTestId('ganji-dial').locator('svg').last();
  await expect(ring).toHaveCSS('transition-property', 'none');
  expect(await placeOf(page, '丙')).toEqual({ offCenter: 0, upper: true });
});

test('메뉴에 여섯 화면이 다 있고, 궁합과 자미두수는 사주를 먼저 넣게 입력 칸으로 데려간다', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  await waitForHydration(page);
  const menu = page.getByRole('region', { name: '무엇을 볼까요' });
  await expect(menu.getByRole('heading', { level: 3 })).toHaveText([
    '작명·이름 풀이',
    '주역 점',
    '날 고르기',
    '집 살펴보기',
    '궁합',
    '자미두수',
  ]);
  await menu.getByRole('button', { name: '생년월일 먼저 넣기 (궁합)' }).click();
  await expect(page.getByLabel('태어난 해')).toBeFocused();
  await expect(page.getByLabel('태어난 해')).toBeInViewport();
});

test('사주를 보고 첫 화면으로 돌아오면 궁합과 자미두수가 바로 열린다', async ({ page }) => {
  await openResult(page);
  await page.getByRole('banner').getByRole('link', { name: '코도사' }).click();
  await page.getByRole('button', { name: '궁합 보기' }).click();
  await expect(page.getByRole('heading', { name: '궁합', level: 1 })).toBeVisible();
  await page.goBack();
  await page.getByRole('button', { name: '자미두수 보기' }).click();
  await expect(page.getByRole('heading', { name: '자미두수', level: 1 })).toBeVisible();
});

test('머리글 메뉴: 넓은 화면에서 화면을 오가도 사주가 남고, 지금 화면을 표시한다', async ({
  page,
}) => {
  await page.setViewportSize(DESKTOP);
  await openResult(page);
  const nav = page.getByRole('navigation', { name: '메뉴' });
  await nav.getByRole('link', { name: '날 고르기' }).click();
  await expect(page.getByRole('heading', { name: '날 고르기', level: 1 })).toBeVisible();
  await expect(nav.getByRole('link', { name: '날 고르기' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await page.goBack();
  await expect(page.getByRole('heading', { name: '사주 원국' })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(nav).toBeHidden();
});

test('근거 보기: 예시 사주의 여덟 글자와 풀이, 책 이름과 원문이 보인다', async ({ page }) => {
  await page.goto('/');
  const evidence = page.getByRole('region', { name: '판단마다 근거가 따라와요' });
  await expect(evidence.getByRole('table')).toContainText('庚');
  await expect(evidence).toContainText('나를 나타내는 태어난 날의 글자(일간)가 금(金)이에요.');
  await expect(evidence).toContainText('『삼명통회』');
  await expect(evidence).toContainText('金者其性義');
});
