/**
 * 오늘의 운과 이번 달의 운(T17.2), 풀이 내려받기(T17.3), 숨겨 둔 AI 상담(T17.4).
 * 파일의 묶음과 차례는 단위 시험(saju-text.test.ts)이 보고, 여기서는 화면의 글과 파일이 같은지,
 * 입력값이 파일·복사한 글에 없는지, 서버에 아무것도 보내지 않는지를 본다.
 */
import { readFile } from 'node:fs/promises';

import type { Download, Page, Request } from '@playwright/test';

import { CHAT_PATH } from '../src/features/chat/contract';
import { FEATURES } from '../src/lib/feature-flags';

import { expect, REFINE_ON, test } from './fixtures';
import { KAKAOTALK_ANDROID, openResult, switchMode } from './helpers';

/** 오늘을 고정한다: 2026-12-29(화) 丁丑일, 대설~소한의 庚子월 */
const NOW = new Date('2026-12-29T12:00:00+09:00');

/** 파일과 복사한 글에 있으면 안 되는 표본의 입력값 (1990-05-15 14:30 여 서울 종로구) */
const INPUT_VALUES = /1990|5월 15일|14:30|14시|오후 2시|종로|서울/;

test.use({ viewport: { width: 360, height: 740 } });

/** 요청이 모두 끝난 뒤 새 요청 없이 이만큼 지나면 잠잠하다고 본다 (밀리초) */
const QUIET_MS = 500;

/**
 * 요청이 잠잠해질 때까지 기다리는 함수를 돌려준다. 화면을 열기 전에 불러, 다음에 열 화면의 코드를
 * 미리 받는 일(T10.5)까지 센다. networkidle은 미리 받기 전에 지나갈 수 있다 (deploy-swap.spec.ts)
 */
function watchRequests(page: Page) {
  const waiting = new Set<Request>();
  let lastAt = Date.now();
  const finish = (request: Request) => {
    waiting.delete(request);
    lastAt = Date.now();
  };
  page.on('request', (request) => {
    waiting.add(request);
    lastAt = Date.now();
  });
  page.on('requestfinished', finish);
  page.on('requestfailed', finish);
  return () => expect.poll(() => waiting.size === 0 && Date.now() - lastAt > QUIET_MS).toBe(true);
}

/** 단추를 눌러 받은 파일 */
async function downloadBy(page: Page, place: 'top' | 'bottom', name: string): Promise<Download> {
  const download = page.waitForEvent('download');
  await page.locator(`[data-save="${place}"]`).getByRole('button', { name }).click();
  return download;
}

/** 받은 파일의 글 */
async function textOf(download: Download): Promise<string> {
  return readFile(await download.path(), 'utf8');
}

test('오늘의 운과 이번 달의 운: 날짜와 간지, 풀이, 해 볼 일이 주제별 풀이의 맨 앞에 있고 운의 흐름에서 바로 간다', async ({
  page,
}) => {
  await page.clock.setFixedTime(NOW);
  await openResult(page);
  const today = page.locator('article[data-moment="day"]');
  await expect(today.getByRole('heading', { name: '오늘의 운' })).toBeVisible();
  await expect(today).toContainText('12월 29일 화요일');
  await expect(today).toContainText('해 볼 일');
  const month = page.locator('article[data-moment="month"]');
  await expect(month).toContainText('12월 7일부터 1월 5일까지');
  await expect(month.locator('dt')).toHaveText(['일', '돈', '사람']);
  const luck = page.getByRole('region', { name: '운의 흐름' });
  // 쉬운 모드의 운의 흐름은 이번 달과 오늘을 되풀이하지 않는다 (T20.1)
  await expect(luck.locator('[data-moment-card]')).toHaveCount(0);
  // 전문가 모드에서도 같은 풀이를 보이고, 간지를 함께 적는다 (T20.1)
  const headline = await today.locator('p').nth(1).innerText();
  await expect(today).not.toContainText('정축일');
  await switchMode(page, '전문가 모드');
  await expect(today).toContainText('12월 29일 화요일 · 丁丑 정축일');
  await expect(month).toContainText(/12월 7일부터 1월 5일까지 · 庚子 경자월/);
  await expect(today).toContainText(headline);
  await expect(luck.locator('[data-moment-card="month"]')).toContainText('庚子');
  await luck.getByRole('link', { name: '오늘 풀이 보기' }).click();
  await expect(today.getByRole('heading', { name: '오늘의 운' })).toBeInViewport();
});

test('오늘의 운은 날이 바뀌면 바뀐다', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-30T00:10:00+09:00'));
  await openResult(page);
  await expect(page.locator('article[data-moment="day"]')).toContainText('12월 30일 수요일');
  await switchMode(page, '전문가 모드');
  await expect(page.locator('article[data-moment="day"]')).toContainText('戊寅 무인일');
});

test('내려받기: 위와 아래 단추가 같은 글 파일을 주고, 화면의 풀이가 들어 있고 입력값은 없다', async ({
  page,
}) => {
  await page.clock.setFixedTime(NOW);
  const quiet = watchRequests(page);
  await openResult(page);
  // AI 다듬기 요청(켰을 때)과 다른 화면의 코드를 미리 받는 일이 끝난 뒤부터 센다
  const reading = page.getByRole('region', { name: '주제별 풀이' });
  await expect(reading).toHaveAttribute('data-refine', REFINE_ON ? 'disabled' : 'off');
  await quiet();
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  const top = await downloadBy(page, 'top', '풀이 내려받기');
  expect(top.suggestedFilename()).toBe('kodosa-saju-20261229.txt');
  await expect(page.locator('[data-save="top"] [role="status"]')).toContainText('시작했어요');
  const bottom = await downloadBy(page, 'bottom', '파일로 내려받기');
  const text = await textOf(top);
  expect(await textOf(bottom)).toBe(text);
  const shown = await page.locator('article[data-moment] > p:not([data-remedy])').allInnerTexts();
  expect(shown.length).toBeGreaterThan(4);
  for (const paragraph of shown) expect(text).toContain(paragraph);
  expect(text).toContain('연주: 庚午(경오)');
  expect(text).not.toMatch(INPUT_VALUES);
  // blob 주소는 기기 안의 주소다
  expect(requests.filter((url) => !url.startsWith('blob:'))).toEqual([]);
});

/** 화면이 옆으로 넘친 만큼 */
function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 복사를 흉내 낸다: 새 방식(modern)과 옛 방식(legacy)을 따로 막을 수 있다 */
async function mockCopy(page: Page, allowed: { modern: boolean; legacy: boolean }) {
  await page.addInitScript((initial) => {
    const state = Object.assign(window, { copied: '', allowed: initial });
    const writeText = (text: string) => {
      if (!state.allowed.modern) return Promise.reject(new Error('막힘'));
      state.copied = text;
      return Promise.resolve();
    };
    Object.defineProperty(navigator, 'clipboard', { value: { writeText } });
    const execCommand = () => {
      if (!state.allowed.legacy) return false;
      const area = document.activeElement as HTMLTextAreaElement;
      state.copied = area.value.slice(area.selectionStart, area.selectionEnd);
      return true;
    };
    Object.defineProperty(document, 'execCommand', { value: execCommand });
  }, allowed);
}

/** 흉내 낸 복사로 들어간 글 */
function copiedOf(page: Page): Promise<string> {
  return page.evaluate(() => (window as unknown as { copied: string }).copied);
}

test('글 복사하기: 클립보드에 같은 글을 넣는다. 둘 다 막히면 글을 펼쳐 직접 복사하게 한다', async ({
  page,
}) => {
  await mockCopy(page, { modern: true, legacy: false });
  await openResult(page);
  const section = page.locator('[data-save="bottom"]');
  const copy = section.getByRole('button', { name: '글 복사하기' });
  await copy.click();
  await expect(section.locator('[data-save-done="copied"]')).toBeVisible();
  const copied = await copiedOf(page);
  expect(copied).toContain('[AI에게 주는 부탁]');
  expect(copied).not.toMatch(INPUT_VALUES);
  await page.evaluate(() => {
    (window as unknown as { allowed: { modern: boolean } }).allowed.modern = false;
  });
  await copy.click();
  await expect(section.locator('[data-save-done="blocked"]')).toBeVisible();
  const opened = section.getByRole('textbox', { name: '풀이 글' });
  await expect(opened).toHaveValue(copied);
  await opened.click();
  const selected = await opened.evaluate((area: HTMLTextAreaElement) => area.selectionEnd);
  expect(selected).toBe(copied.length);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test.describe('카카오톡 안에서 연 화면', () => {
  test.use({ userAgent: KAKAOTALK_ANDROID });

  test('되지 않는 내려받기 대신 위아래 모두 글 복사하기를 두고, 새 방식이 막히면 옛 방식으로 복사한다', async ({
    page,
  }) => {
    await mockCopy(page, { modern: false, legacy: true });
    await openResult(page);
    await expect(page.getByRole('button', { name: /내려받기/ })).toHaveCount(0);
    const top = page.locator('[data-save="top"]');
    await top.getByRole('button', { name: '풀이 글 복사하기' }).click();
    await expect(top.locator('[data-save-done="copied"]')).toBeVisible();
    const copied = await copiedOf(page);
    expect(copied).toContain('[AI에게 주는 부탁]');
    expect(copied).not.toMatch(INPUT_VALUES);
    const bottom = page.locator('[data-save="bottom"]');
    await expect(bottom.locator('[data-in-app]')).toContainText('크롬이나 사파리에서');
    await bottom.getByRole('button', { name: '글 복사하기' }).click();
    await expect(bottom.locator('[data-save-done="copied"]')).toBeVisible();
    expect(await copiedOf(page)).toBe(copied);
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  });
});

test('숨겨 둔 AI 상담: 결과 화면에 칸과 바로가기가 없고, 서버도 꺼짐으로 답한다 (T17.4)', async ({
  page,
  request,
}) => {
  test.skip(FEATURES.chat, 'AI 상담을 다시 보이게 했다 (chat.spec.ts가 본다)');
  await openResult(page);
  await expect(page.locator('[data-chat]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'AI 상담' })).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('상담을');
  const response = await request.post(CHAT_PATH, { data: {} });
  expect(await response.json()).toEqual({ ok: false, reason: 'disabled' });
});
