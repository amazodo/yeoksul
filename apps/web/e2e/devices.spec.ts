import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { SAMPLE_ENTRY, chartPillars, fillBirth } from './helpers';

/** iOS Safari는 글자 크기 16px 미만 입력란에 초점이 가면 화면을 확대한다 */
const IOS_NO_ZOOM_FONT_PX = 16;

/** 모바일 LCP 한도 (NFR-WEB-04) */
const LCP_LIMIT_MS = 2500;
/** 비트 → 바이트 */
const BITS_PER_BYTE = 8;
/** Lighthouse 모바일 기준에 가까운 느린 4G: 왕복 150ms, 내려받기 1.6Mbps, 올리기 750kbps */
const SLOW_4G = {
  offline: false,
  latency: 150,
  downloadThroughput: 1_600_000 / BITS_PER_BYTE,
  uploadThroughput: 750_000 / BITS_PER_BYTE,
} as const;
/** 휴대폰 CPU를 흉내 내는 감속 배율 */
const CPU_SLOWDOWN = 4;

/** 캐시 없이 페이지를 열어 마지막 LCP 후보 시각(ms)을 읽는다 */
async function measureLcp(page: Page, path: string): Promise<number> {
  await page.goto(path, { waitUntil: 'networkidle' });
  return page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        new PerformanceObserver((list) => {
          resolve(list.getEntries().at(-1)?.startTime ?? Number.NaN);
        }).observe({ type: 'largest-contentful-paint', buffered: true });
      }),
  );
}

/** 문서 가로 넘침(px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 글자를 치는 입력란(체크박스·라디오 제외)의 글자 크기 중 가장 작은 값(px) */
async function smallestInputFontPx(page: Page): Promise<number> {
  return page.evaluate(() =>
    Math.min(
      ...[
        ...document.querySelectorAll(
          'input:not([type="checkbox"]):not([type="radio"]), select, textarea',
        ),
      ].map((input) => Number.parseFloat(getComputedStyle(input).fontSize)),
    ),
  );
}

/** 원국표 한자가 제목 한자 웹폰트(노토 세리프 700, T16.2)로 그려지는지: 글꼴을 받아 두고 상태를 본다 */
async function hanjaFontLoaded(page: Page): Promise<boolean> {
  return page.evaluate(async () => {
    const glyph = document.querySelector('table td span.font-display');
    if (glyph === null) return false;
    const { fontFamily, fontWeight } = getComputedStyle(glyph);
    const variable = getComputedStyle(document.documentElement).getPropertyValue(
      '--font-noto-serif-display',
    );
    const plain = (name: string) => name.replaceAll(/['"]/g, '').trim();
    const hanjaFamily = plain(variable.split(',')[0] ?? '');
    const isListed = hanjaFamily !== '' && plain(fontFamily).includes(hanjaFamily);
    await document.fonts.ready;
    // 받기를 시키지 않고, 화면이 스스로 받은 것만 센다
    const isLoaded = [...document.fonts].some(
      (face) => plain(face.family) === hanjaFamily && face.status === 'loaded',
    );
    const font = `${fontWeight} 30px "${hanjaFamily}"`;
    return isListed && isLoaded && document.fonts.check(font, glyph.textContent);
  });
}

test('휴대폰 기기 프로필: 입력 → 원국표 → 풀이, 가로 넘침 없음, 간지 웹폰트 (T1.14)', async ({
  page,
}, testInfo) => {
  const name = testInfo.project.name;
  await page.goto('/');
  expect(await smallestInputFontPx(page)).toBeGreaterThanOrEqual(IOS_NO_ZOOM_FONT_PX);
  await fillBirth(page, SAMPLE_ENTRY);
  await page.getByRole('button', { name: '사주 보기' }).tap();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  expect(await chartPillars(page)).toEqual(['癸未', '庚辰', '辛巳', '庚午']);
  expect(await hanjaFontLoaded(page)).toBe(true);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page.screenshot({ path: `test-results/device-${name}-easy.png`, animations: 'disabled' });

  // 접힌 낱말 풀이를 손가락으로 펴고, 위의 단추로 풀이를 내려받는다 (T17.3)
  const terms = page.locator('details[data-terms]').first();
  await terms.getByText(/^낱말 풀이/).tap();
  await expect(terms.locator('[data-term]').first()).toBeVisible();
  const download = page.waitForEvent('download');
  await page.locator('[data-save="top"]').getByRole('button', { name: '풀이 내려받기' }).tap();
  expect((await download).suggestedFilename()).toMatch(/^kodosa-saju-\d{8}\.txt$/);

  await page.getByRole('button', { name: '전문가 모드' }).tap();
  const stages = page.locator('[data-detail="twelve-stage"] td');
  await expect(stages).toHaveText(['관대', '양', '장생', '목욕']);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page
    .getByRole('table', { name: /사주 원국표/ })
    .screenshot({ path: `test-results/device-${name}-expert-chart.png`, animations: 'disabled' });
});

test('모바일 LCP 2.5초 이하: 느린 4G·CPU 4배 감속, 캐시 없음 (NFR-WEB-04, T1.14)', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', '네트워크·CPU 감속은 Chromium CDP로만 건다');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', SLOW_4G);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });
  const formLcp = await measureLcp(page, '/');
  const resultLcp = await measureLcp(page, '/saju');
  test
    .info()
    .annotations.push(
      { type: 'LCP / (입력 폼)', description: `${formLcp.toFixed(0)}ms` },
      { type: 'LCP /saju (직접 열기)', description: `${resultLcp.toFixed(0)}ms` },
    );
  expect(formLcp).toBeLessThanOrEqual(LCP_LIMIT_MS);
  expect(resultLcp).toBeLessThanOrEqual(LCP_LIMIT_MS);
});
