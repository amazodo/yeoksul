/**
 * 결과 이미지 공유 (T6.3, FR-SHARE-01): 이미지를 만들 때 서버 요청이 없고(글꼴 파일 말고),
 * 기본 이미지에는 생년월일시를 넣지 않으며, 공유가 되는 기기는 공유 시트·안 되는 기기는 저장.
 * 파일 이름·공유 글에도 입력값이 없다 (NFR-PRIV-01·02). 360px 넘침 없음.
 */
import { type Page, type Request } from '@playwright/test';

import { REFINE_PATH } from '../src/features/refine/contract';

import { expect, test } from './fixtures';
import { openResult } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;
/** 이미지 폭 (draw-share-card.ts LAYOUT.width) */
const IMAGE_WIDTH = 1080;
/** 입력이 새면 보이는 글 */
const LEAK = /1990|14:30|종로|서울|%EC%A2%85/;

test.use({ viewport: MOBILE });

/** 공유 기능을 흉내 낸다: 'none'은 공유 없는 기기, 'ok'는 받은 파일을 기록, 'abort'는 사용자가 닫음 */
async function stubShare(page: Page, mode: 'none' | 'ok' | 'abort') {
  await page.addInitScript((shareMode) => {
    const record = window as unknown as { shared?: unknown };
    if (shareMode === 'none') {
      Object.defineProperty(Navigator.prototype, 'canShare', { value: undefined });
      return;
    }
    Object.defineProperty(Navigator.prototype, 'canShare', { value: () => true });
    Object.defineProperty(Navigator.prototype, 'share', {
      value: (data: ShareData) => {
        if (shareMode === 'abort') {
          record.shared = 'aborted';
          return Promise.reject(new DOMException('닫음', 'AbortError'));
        }
        const files = data.files ?? [];
        record.shared = {
          names: files.map((file) => file.name),
          types: files.map((file) => file.type),
          title: data.title ?? null,
          text: data.text ?? null,
          url: data.url ?? null,
        };
        return Promise.resolve();
      },
    });
  }, mode);
}

/** 결과를 열고 이미지 칸으로 간다 (AI 다듬기는 꺼진 것으로) */
async function openShare(page: Page) {
  await page.route(`**${REFINE_PATH}`, (route) =>
    route.fulfill({ status: 503, json: { ok: false, reason: 'disabled' } }),
  );
  await openResult(page);
  await page
    .getByRole('navigation', { name: '결과 칸 바로가기' })
    .getByRole('link', { name: '이미지 공유' })
    .click();
  return page.getByRole('region', { name: '결과 이미지' });
}

/** 이미지를 만들고, 그동안 나간 요청(글꼴 파일 말고)과 글꼴 요청 수를 돌려준다 */
async function makeImage(page: Page) {
  const requests: Request[] = [];
  const listener = (request: Request) => requests.push(request);
  page.on('request', listener);
  const section = page.getByRole('region', { name: '결과 이미지' });
  await section.getByRole('button', { name: '이미지 만들기' }).click();
  await expect(section).toHaveAttribute('data-share', 'ready');
  page.off('request', listener);
  const fonts = requests.filter((request) =>
    /\/_next\/static\/media\/.+\.woff2$/.test(request.url()),
  );
  const others = requests.filter(
    (request) => !fonts.includes(request) && !request.url().startsWith('blob:'),
  );
  return {
    others: others.map((request) => `${request.method()} ${request.url()}`),
    fonts: fonts.length,
  };
}

/** 미리보기 이미지 크기 */
async function previewSize(page: Page) {
  const image = page.getByRole('region', { name: '결과 이미지' }).getByRole('img');
  await expect(image).toBeVisible();
  return image.evaluate((node: HTMLImageElement) => ({
    width: node.naturalWidth,
    height: node.naturalHeight,
  }));
}

test('공유 없는 기기: 이미지는 서버 요청 없이 만들고 저장한다, 기본은 생년월일시 없음, 360px', async ({
  page,
}) => {
  await stubShare(page, 'none');
  const section = await openShare(page);
  const made = await makeImage(page);
  // 화면의 원국표가 같은 한자를 이미 받아 두어 글꼴 요청도 없다 (한글은 기기 고딕)
  expect(made.others).toEqual([]);
  expect(made.fonts).toBe(0);
  await expect(section.getByRole('img')).toHaveAttribute('data-include-birth', 'false');
  const size = await previewSize(page);
  expect(size.width).toBe(IMAGE_WIDTH);
  expect(size.height).toBeGreaterThan(1200);
  await expect(section.getByRole('button', { name: '공유하기' })).toHaveCount(0);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    section.getByRole('link', { name: '저장하기' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('kodosa-saju.png');
  await download.saveAs('test-results/share-default.png');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(0);
  await section.screenshot({ path: 'test-results/share-section-360.png', animations: 'disabled' });
});

test('생년월일시 넣기를 고르면 옛 이미지를 지우고, 다시 만든 이미지에 넣는다', async ({ page }) => {
  await stubShare(page, 'none');
  const section = await openShare(page);
  await makeImage(page);
  const plain = await previewSize(page);
  await section.getByLabel('생년월일시·성별·출생지 넣기').check();
  await expect(section).toHaveAttribute('data-share', 'idle');
  await expect(section.getByRole('img')).toHaveCount(0);
  expect((await makeImage(page)).others).toEqual([]);
  await expect(section.getByRole('img')).toHaveAttribute('data-include-birth', 'true');
  expect((await previewSize(page)).height).toBeGreaterThan(plain.height);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    section.getByRole('link', { name: '저장하기' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('kodosa-saju.png');
  await download.saveAs('test-results/share-with-birth.png');
});

test('공유 되는 기기: 공유 시트에 PNG 파일 하나, 제목만 있고 입력값은 없다', async ({ page }) => {
  await stubShare(page, 'ok');
  const section = await openShare(page);
  await makeImage(page);
  await section.getByRole('button', { name: '공유하기' }).click();
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { shared?: unknown }).shared))
    .toEqual({
      names: ['kodosa-saju.png'],
      types: ['image/png'],
      title: '코도사 사주 원국',
      text: null,
      url: null,
    });
  expect(page.url()).not.toMatch(LEAK);
  await expect(section.getByRole('link', { name: '저장하기' })).toBeVisible();
});

test('공유 시트를 닫으면 실패 안내를 보이지 않는다', async ({ page }) => {
  await stubShare(page, 'abort');
  const section = await openShare(page);
  await makeImage(page);
  await section.getByRole('button', { name: '공유하기' }).click();
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { shared?: unknown }).shared))
    .toBe('aborted');
  await expect(section.getByText('공유하지 못했어요')).toHaveCount(0);
});

test('안드로이드처럼 Fallback 글꼴(기기의 Times New Roman)이 없는 기기에서도 이미지를 만든다 (T6.7)', async ({
  page,
  browserName,
}) => {
  await stubShare(page, 'none');
  // next/font의 Fallback 글꼴은 local("Times New Roman")이다. 그 글꼴이 없는 기기처럼 받을 수 없는 기기 글꼴을 같은 이름으로 더한다
  await page.addInitScript(() => {
    for (const family of ['Noto Serif KR Fallback', 'Noto Serif TC Fallback']) {
      document.fonts.add(new FontFace(family, 'local("No Such Device Font")'));
    }
  });
  const section = await openShare(page);
  // 흉내가 맞는지: Chrome 계열은 글꼴 목록 전체로 받으면 실패한다 (고치기 전 코드가 하던 일).
  // WebKit은 기기 글꼴 하나를 못 찾아도 받기를 실패로 끝내지 않아 이 확인만 Chromium에서 한다
  const listLoad = await page.evaluate(() =>
    document.fonts.load('400 120px "Noto Serif KR","Noto Serif KR Fallback"', '甲').then(
      () => 'ok',
      () => 'rejected',
    ),
  );
  if (browserName === 'chromium') expect(listLoad).toBe('rejected');
  expect((await makeImage(page)).others).toEqual([]);
  await expect(section.getByRole('img')).toBeVisible();
});

test('글꼴 조각을 받지 못해도(망이 끊김) 이미 받은 글꼴과 기기 글꼴로 이미지를 만든다', async ({
  page,
}) => {
  await stubShare(page, 'none');
  await page.route('**/_next/static/media/*.woff2', (route) => route.abort());
  const section = await openShare(page);
  await makeImage(page);
  await expect(section.getByRole('img')).toBeVisible();
});

test('그래도 만들지 못하면 어느 단계인지 안내에 붙인다 (PNG 만들기 실패)', async ({ page }) => {
  await stubShare(page, 'none');
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.toBlob = function (callback: BlobCallback) {
      callback(null);
    };
  });
  const section = await openShare(page);
  await section.getByRole('button', { name: '이미지 만들기' }).click();
  await expect(section).toHaveAttribute('data-share', 'error');
  await expect(section).toHaveAttribute('data-share-error', 'png');
  await expect(
    section.getByText('이미지를 만들지 못했어요. 다시 눌러 주세요. (PNG 만들기 실패)'),
  ).toBeVisible();
});
