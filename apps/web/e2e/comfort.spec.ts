/**
 * 손과 눈의 편의 (T18.9): 넣은 시각 되짚기, 새벽·아침 같은 때, 맨 위의 입력 고치기, 누르는 넓이,
 * 낱말 단위 줄바꿈, 글자를 키웠을 때의 첫 화면
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { SAMPLE_ENTRY, chartPillars, openResult, switchMode, waitForHydration } from './helpers';

const PHONE = { width: 360, height: 740 } as const;
/** 누르는 넓이의 아래 한계. 권장은 44px이고, 입력 칸 바로 위의 체크 칸만 40px이다 */
const MIN_TAP_PX = 40;

test.use({ viewport: PHONE });

/** 누를 수 있는 것마다 가운데에서 위아래로 실제로 눌리는 높이를 재서, 모자란 것을 적는다 */
async function smallTargets(page: Page): Promise<{ count: number; small: string[] }> {
  return page.evaluate((min) => {
    const selector = 'a[href], button:enabled, summary, label:has(input), select';
    const small: string[] = [];
    let count = 0;
    for (const element of document.querySelectorAll<HTMLElement>(selector)) {
      if (!element.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true }))
        continue;
      element.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      const box = element.getBoundingClientRect();
      if (box.width < 2) continue;
      count += 1;
      const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
      const hits = (offset: number) => element.contains(document.elementFromPoint(x, y + offset));
      let [up, down] = [0, 0];
      while (up < min && hits(-up - 1)) up += 1;
      while (down < min && hits(down + 1)) down += 1;
      if (up + down + 1 < min) small.push(`${String(up + down + 1)}px ${element.innerText}`);
    }
    return { count, small };
  }, MIN_TAP_PX);
}

test('넣은 시각을 말로 되짚고, 오후로 바꾸면 결과에도 그대로 나온다 (FR-IN-10)', async ({
  page,
}) => {
  await page.goto('/');
  await waitForHydration(page);
  const hour = page.getByLabel('태어난 시 (0~23시)');
  await hour.fill('3');
  await expect(page.getByText('오전 3시로 봐요.')).toBeVisible();
  await page.getByRole('button', { name: '오후로 바꾸기' }).click();
  await expect(hour).toHaveValue('15');
  await expect(page.getByText('오후 3시로 봐요.')).toBeVisible();
  await hour.fill('24');
  await expect(page.getByText(/시로 봐요/)).toHaveCount(0);
});

test('새벽만 알면 새벽으로 보고, 될 수 있는 시주를 알려 준다 (FR-IN-09)', async ({ page }) => {
  await page.goto('/');
  await waitForHydration(page);
  await page.getByLabel('태어난 해').fill('1990');
  await page.getByLabel('태어난 달').fill('5');
  await page.getByLabel('태어난 날').fill('15');
  await page.getByLabel('모름').check();
  await page.getByRole('radiogroup', { name: '태어난 때' }).getByText('새벽').click();
  await expect(page.getByText(/밤 12시부터 오전 6시 사이로 보고/)).toBeVisible();
  await page.screenshot({ path: 'test-results/birth-form-period-360.png' });
  await page.getByRole('radiogroup', { name: '성별' }).getByText('여').click();
  const place = page.getByRole('combobox', { name: '출생지' });
  await place.fill(SAMPLE_ENTRY.placeQuery);
  await place.press('Enter');
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByText(/5월 15일 새벽\(시각 모름\)/)).toBeVisible();
  await expect(page.getByText(/시의 칸은 비워 두고, 나머지 여섯 글자로 풀었어요/)).toBeVisible();
  // 될 수 있는 시주의 이름은 전문가 모드에서 알린다 (T20.1)
  await switchMode(page, '전문가 모드');
  await expect(page.getByText(/시주는 자시·축시·인시·묘시 가운데 하나입니다/)).toBeVisible();
  await switchMode(page, '쉬운 모드');
  expect((await chartPillars(page))[0]).toBe('??');
  // 밤 11시 뒤의 이야기는 새벽에 태어난 사람에게 하지 않는다
  await expect(page.getByRole('heading', { name: /사주가 달라질 수/ })).toHaveCount(0);

  await page.getByRole('link', { name: '입력 고치기' }).first().click();
  await expect(page.getByRole('radio', { name: '새벽' })).toBeChecked();
});

test('입력 고치기가 첫 화면에 보인다', async ({ page }) => {
  await openResult(page);
  await expect(page.getByRole('link', { name: '입력 고치기' }).first()).toBeInViewport();
});

for (const path of ['/', '/naming', '/iching', '/days', '/ways', '/house'] as const) {
  test(`누르는 넓이가 40px 이상이다: ${path}`, async ({ page }) => {
    await page.goto(path);
    if (path === '/') await waitForHydration(page);
    else await page.locator('main :is(button, label)').first().waitFor();
    const { count, small } = await smallTargets(page);
    expect(count).toBeGreaterThan(3);
    expect(small).toEqual([]);
  });
}

test('누르는 넓이가 40px 이상이다: 사주 결과의 두 모드', async ({ page }) => {
  await openResult(page);
  expect((await smallTargets(page)).small).toEqual([]);
  await switchMode(page, '전문가 모드');
  expect((await smallTargets(page)).small).toEqual([]);
});

test('출생지 목록의 칸마다 누르는 높이가 40px 이상이다 (T18.10)', async ({ page }) => {
  await page.goto('/');
  await waitForHydration(page);
  const place = page.getByRole('combobox', { name: '출생지' });
  const heights = async (): Promise<number[]> =>
    page
      .getByRole('option')
      .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().height));
  await place.click();
  expect(Math.min(...(await heights()))).toBeGreaterThanOrEqual(MIN_TAP_PX);
  await page.getByRole('option', { name: '강원' }).click();
  await place.click();
  await expect(page.getByRole('option', { name: '강원특별자치도 강릉시' })).toBeVisible();
  expect(Math.min(...(await heights()))).toBeGreaterThanOrEqual(MIN_TAP_PX);
});

test('낱말 가운데서 줄이 바뀌지 않는다', async ({ page }) => {
  await openResult(page);
  const broken = await page.evaluate(() => {
    const found: string[] = [];
    const walker = document.createTreeWalker(document.querySelector('main') ?? document.body, 4);
    const range = document.createRange();
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      const text = node.textContent ?? '';
      for (const { 0: word, index } of text.matchAll(/[가-힣]{2,}/gu)) {
        range.setStart(node, index);
        range.setEnd(node, index + word.length);
        const tops = [...range.getClientRects()].map((rect) => Math.round(rect.top));
        if (new Set(tops).size > 1) found.push(word);
      }
    }
    return found;
  });
  expect(broken).toEqual([]);
});

// 150%는 브라우저 설정에서 고를 수 있는 가장 큰 글자다 (16px → 24px)
for (const [scale, width] of [
  [100, 360],
  [130, 360],
  [150, 360],
  [130, 412],
] as const) {
  test(`글자 크기 ${String(scale)}%, 너비 ${String(width)}px: 첫 화면의 제목과 윤도의 글자가 겹치지 않는다`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: PHONE.height });
    await page.clock.setFixedTime(new Date('2026-12-29T12:00:00+09:00'));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.addStyleTag({ content: `html { font-size: ${String(scale)}%; }` });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `test-results/home-text-${String(scale)}-${String(width)}.png` });
    const overlaps = await page.evaluate(() => {
      const range = document.createRange();
      const lines = [...document.querySelectorAll('h1 span')].map((line) => {
        range.selectNodeContents(line);
        return range.getBoundingClientRect();
      });
      const glyphs = [...document.querySelectorAll('[data-testid="ganji-dial"] text')];
      return glyphs
        .filter((glyph) => {
          const box = glyph.getBoundingClientRect();
          return lines.some(
            (line) =>
              box.left < line.right &&
              box.right > line.left &&
              box.top < line.bottom &&
              box.bottom > line.top,
          );
        })
        .map((glyph) => glyph.textContent);
    });
    expect(overlaps).toEqual([]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
