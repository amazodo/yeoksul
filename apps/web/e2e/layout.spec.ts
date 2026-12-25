import { expect, test } from '@playwright/test';

/** 확인할 화면 크기 (NFR-WEB-01: 360px 이상) */
const VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 740 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 800 },
] as const;

for (const viewport of VIEWPORTS) {
  test(`${viewport.name}: 가로 넘침 없이 머리글·모드 전환·간지·면책 문구가 보인다`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(page.getByRole('link', { name: '코도사' })).toBeVisible();
    await expect(page.getByRole('group', { name: '화면 모드' })).toBeVisible();
    await expect(page.getByRole('region', { name: '천간' }).getByText('甲')).toBeVisible();
    const disclaimer = page.getByText('전통 역학 이론에 기반한 참고 정보');
    await disclaimer.scrollIntoViewIfNeeded();
    await expect(disclaimer).toBeVisible();
    // 고정 머리글이 스크롤 위치에 찍히지 않도록 맨 위로 돌아가서 전체 화면을 찍는다
    await page.evaluate(() => {
      window.scrollTo(0, 0);
    });
    await page.screenshot({ path: `test-results/layout-${viewport.name}.png`, fullPage: true });
  });
}

test('모드 전환: 전문가 모드를 누르면 바뀌고, 다시 열어도 기억한다 (FR-MODE-01·02)', async ({
  page,
}) => {
  await page.goto('/');
  const expert = page.getByRole('button', { name: '전문가 모드' });
  await expect(page.getByRole('button', { name: '쉬운 모드' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expert.click();
  await expect(expert).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText(/전문가 모드: 원국표/)).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: '전문가 모드' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  const stored = await page.evaluate(() => localStorage.getItem('yeoksul-view-mode'));
  expect(stored).toContain('"mode":"expert"');
});
