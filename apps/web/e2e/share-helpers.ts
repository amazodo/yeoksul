/**
 * 이미지 칸 시험 도우미 (T6.3, T10.6에서 나눔): 결과 이미지와 궁합 이미지 시험이 함께 쓴다.
 */
import { type Locator, type Page, type Request } from '@playwright/test';

import { expect } from './fixtures';

/** 이미지 폭 (draw-base.ts LAYOUT.width) */
export const IMAGE_WIDTH = 1080;

/** 공유 기능을 흉내 낸다: 'none'은 공유 없는 기기, 'ok'는 받은 파일을 기록, 'abort'는 사용자가 닫음 */
export async function stubShare(page: Page, mode: 'none' | 'ok' | 'abort') {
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

/** 흉내 낸 공유 시트가 받은 것 */
export async function sharedData(page: Page): Promise<unknown> {
  return page.evaluate(() => (window as unknown as { shared?: unknown }).shared);
}

/**
 * 화면을 옮긴 뒤 브라우저가 스스로 받는 탭 아이콘. 이미지 만들기와 때가 겹칠 수 있어 뺀다 (T16.2).
 * 주소 뒤에는 파일 내용으로 만든 값만 붙는다
 */
const TAB_ICON = /\/icon\.svg\?[0-9a-f]{16}$/;

/** 이미지를 만들고, 그동안 나간 요청(글꼴 파일과 탭 아이콘 말고)과 글꼴 요청 수를 돌려준다 */
export async function makeImage(section: Locator) {
  const page = section.page();
  // 첫 화면이 다른 화면의 코드를 미리 받는 일(T10.5)이 끝난 뒤부터 센다
  await page.waitForLoadState('networkidle');
  const requests: Request[] = [];
  const listener = (request: Request) => requests.push(request);
  page.on('request', listener);
  await section.getByRole('button', { name: '이미지 만들기' }).click();
  await expect(section).toHaveAttribute('data-share', 'ready');
  page.off('request', listener);
  const fonts = requests.filter((request) =>
    /\/_next\/static\/media\/.+\.woff2$/.test(request.url()),
  );
  const others = requests.filter(
    (request) =>
      !fonts.includes(request) &&
      !request.url().startsWith('blob:') &&
      !TAB_ICON.test(request.url()),
  );
  return {
    others: others.map((request) => `${request.method()} ${request.url()}`),
    fonts: fonts.length,
  };
}

/** 미리보기 이미지 크기 */
export async function previewSize(section: Locator) {
  const image = section.getByRole('img');
  await expect(image).toBeVisible();
  // 주소를 넣은 뒤 그림을 푸는 데 시간이 걸린다 (Safari는 그동안 크기가 0이다)
  await expect
    .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalHeight))
    .toBeGreaterThan(0);
  return image.evaluate((node: HTMLImageElement) => ({
    width: node.naturalWidth,
    height: node.naturalHeight,
  }));
}
