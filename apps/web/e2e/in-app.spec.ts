/**
 * 카카오톡 같은 앱 안에서 연 화면 (T17.6): 첫 화면의 '다른 브라우저로 열기' 안내와, 이미지 크게 보기.
 * 앱 밖으로 실제로 열리는지는 흉내 낼 수 없어 주소만 본다 (실기기 확인은 사용자)
 */
import type { Locator, Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { KAKAOTALK_ANDROID, openGunghap, openResult } from './helpers';
import { makeImage, stubShare } from './share-helpers';

const VIEWPORT = { width: 360, height: 640 } as const;
const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148';

test.use({ viewport: VIEWPORT });

/** 화면이 옆으로 넘친 만큼 */
function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 크게 보기: 이미지 전체가 한 화면에 들어오고, 누르거나 Esc로 닫힌다 */
async function expectViewer(page: Page, section: Locator) {
  await makeImage(section);
  await expect(section.getByRole('link', { name: '저장하기' })).toHaveCount(0);
  await expect(section.locator('[data-in-app]')).toContainText('화면을 캡처');
  const open = section.getByRole('button', { name: '크게 보기' });
  const viewer = page.getByRole('dialog', { name: '이미지 크게 보기' });
  await open.click();
  const box = await viewer.getByRole('img').boundingBox();
  if (box === null) throw new Error('크게 본 이미지가 없음');
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(VIEWPORT.width);
  expect(box.y + box.height).toBeLessThanOrEqual(VIEWPORT.height);
  // 폭이나 높이 가운데 하나는 화면에 꽉 찬다
  expect(Math.max(box.width / VIEWPORT.width, box.height / VIEWPORT.height)).toBeGreaterThan(0.98);
  await viewer.getByRole('button', { name: '크게 보기 닫기' }).click();
  await expect(viewer).toBeHidden();
  // 키보드로 열고 닫으면 초점이 단추로 돌아온다 (사파리는 눌러서는 단추에 초점을 주지 않는다)
  await open.press('Enter');
  await expect(viewer).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(open).toBeFocused();
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
}

test('보통 브라우저의 첫 화면에는 안내가 없다', async ({ page }) => {
  await openResult(page);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('[data-open-outside]')).toHaveCount(0);
});

test.describe('안드로이드 카카오톡', () => {
  test.use({ userAgent: KAKAOTALK_ANDROID });

  test('첫 화면 맨 위에서 다른 브라우저로 열게 하고, 결과 화면에는 두지 않는다', async ({
    page,
    baseURL,
  }) => {
    await page.goto('/');
    const notice = page.getByRole('complementary', { name: '다른 브라우저로 열기' });
    await expect(notice).toContainText('크롬에서 열면 이미지와 파일도 저장할 수 있어요.');
    await expect(notice).toContainText('안 열리면 메뉴(⋮)에서');
    const home = encodeURIComponent(new URL('/', baseURL).href);
    await expect(notice.getByRole('link', { name: '다른 브라우저로 열기' })).toHaveAttribute(
      'href',
      `kakaotalk://web/openExternal?url=${home}`,
    );
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    await openResult(page);
    await expect(notice).toHaveCount(0);
  });

  test('결과 이미지와 궁합 이미지는 저장하기 대신 크게 보기로 캡처한다', async ({ page }) => {
    await stubShare(page, 'none');
    await openResult(page);
    await expectViewer(page, page.getByRole('region', { name: '결과 이미지' }));
    await openGunghap(page);
    await expectViewer(page, page.getByRole('region', { name: '궁합 이미지' }));
  });
});

test.describe('아이폰의 다른 앱', () => {
  test.use({ userAgent: `${IPHONE} Instagram 390.0` });

  test('밖에서 여는 주소가 없으므로 단추 없이 앱의 메뉴만 알린다', async ({ page }) => {
    await page.goto('/');
    const notice = page.getByRole('complementary', { name: '다른 브라우저로 열기' });
    await expect(notice).toContainText('사파리에서 열면');
    await expect(notice).toContainText('공유 단추');
    await expect(notice).not.toContainText('안 열리면');
    await expect(notice.getByRole('link')).toHaveCount(0);
  });
});
