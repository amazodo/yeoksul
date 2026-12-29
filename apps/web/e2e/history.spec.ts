/** 새로 고친 뒤 뒤로·앞으로 가기 (T18.2): 어느 길로 돌아와도 첫 화면이 움직인다 */
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { choosePlace, openResult } from './helpers';

/** 새로 고치고, 입력이 지워진 안내에 React가 붙을 때까지 기다린다 */
async function reloadResult(page: Page) {
  await page.reload();
  await expectNoInput(page);
  await page.waitForFunction(() =>
    Object.keys(document.querySelector('main') ?? {}).some((key) => key.startsWith('__reactFiber')),
  );
}

/** 입력이 없다는 안내가 보이는지 */
async function expectNoInput(page: Page) {
  await expect(page.getByRole('heading', { name: '입력한 사주 정보가 없습니다' })).toBeVisible();
}

/** Next가 페이지를 다시 받는 요청을 모은다. 하나라도 있으면 화면이 멈추거나 친 글이 지워진다 */
function watchPageData(page: Page): string[] {
  const urls: string[] = [];
  page.on('request', (request) => {
    if (request.headers().rsc !== undefined) urls.push(request.url());
  });
  return urls;
}

/** 첫 화면이 나올 때까지 뒤로 간다 */
async function backToHome(page: Page, steps: number) {
  for (let step = 0; step < steps; step += 1) await page.goBack();
  await expect(page).toHaveURL('/');
}

/** 첫 화면의 칸과 단추가 움직이는지 */
async function expectAlive(page: Page) {
  await choosePlace(page, '종로', '서울특별시 종로구');
  await expect(page.getByRole('combobox', { name: '출생지' })).toHaveValue('서울특별시 종로구');
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByLabel('태어난 해')).toHaveAttribute('aria-invalid', 'true');
}

/** 결과 화면의 칸 바로가기를 누른다 */
async function jumpTo(page: Page, name: string, hash: string) {
  await page.getByRole('link', { name, exact: true }).first().click();
  await expect(page).toHaveURL(`/saju${hash}`);
}

test.describe('새로 고친 뒤 뒤로 가기', () => {
  test('칸 바로가기를 누르고 새로 고친 뒤 돌아와도 입력할 수 있다', async ({ page }) => {
    await openResult(page);
    await jumpTo(page, '성격', '#interpretation-personality');
    await reloadResult(page);
    const pageData = watchPageData(page);
    await backToHome(page, 2);
    await expectAlive(page);
    expect(pageData).toEqual([]);
  });

  test('궁합까지 갔다가 새로 고친 뒤 돌아와도 입력할 수 있다', async ({ page }) => {
    await openResult(page);
    await page.getByRole('button', { name: '궁합 보기' }).first().click();
    await expect(page).toHaveURL('/gunghap');
    await reloadResult(page);
    const pageData = watchPageData(page);
    await page.goBack();
    await expect(page).toHaveURL('/saju');
    await expectNoInput(page);
    await backToHome(page, 1);
    await expectAlive(page);
    expect(pageData).toEqual([]);
  });

  test('첫 화면에서 앞으로 갔다가 다시 뒤로 와도 입력할 수 있다', async ({ page }) => {
    await openResult(page);
    await jumpTo(page, '성격', '#interpretation-personality');
    await reloadResult(page);
    const pageData = watchPageData(page);
    await backToHome(page, 2);
    await page.goForward();
    await expectNoInput(page);
    await backToHome(page, 1);
    await expectAlive(page);
    expect(pageData).toEqual([]);
  });
});
