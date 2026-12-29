/**
 * 쓰는 동안 새 배포가 올라와도 입력이 남는지 (T8.10 뒤 고침).
 * Next는 라우터가 받은 화면 데이터(RSC)의 빌드 번호가 다르면 페이지 전체를 새로 연다. 입력은 메모리에만
 * 있어(NFR-PRIV-02) 그때 사라진다. 새 배포를 흉내 낸다: 화면 데이터는 다른 빌드 번호로, 옛 코드 조각은 404로.
 */
import type { Page, Route } from '@playwright/test';

import { expect, test } from './fixtures';
import {
  fillBirth,
  openGunghap,
  openPartnerForm,
  openResult,
  SAMPLE_ENTRY,
  waitForHydration,
} from './helpers';

/** 미리 받아 둔 화면을 Next가 버릴 만큼 긴 시간 (기본 5분) */
const LONG_INPUT = '10:00';

/** 화면 데이터의 빌드 번호를 바꿔 돌려준다 (RSC 본문의 "b" 값) */
async function otherBuild(route: Route) {
  if (route.request().headers().rsc === undefined) {
    await route.fallback();
    return;
  }
  const response = await route.fetch();
  const body = (await response.text()).replace(/"b":"[^"]+"/, '"b":"new-deployment"');
  await route.fulfill({ response, body });
}

/** 이제부터 새 배포다: 화면 데이터는 다른 빌드, 옛 코드 조각은 없다 */
async function swapDeployment(page: Page) {
  await page.route(/\/(saju)?(\?.*)?$/, otherBuild);
  await page.route('**/_next/static/chunks/**', (route) => route.fulfill({ status: 404 }));
}

/**
 * 첫 화면을 열고, 미리 받는 결과 화면 코드(첫 HTML에 없는 조각)를 다 받을 때까지 기다린다.
 * networkidle은 이어받기가 늦으면 코드를 부르기도 전에 지나간다 (WebKit에서 드러남)
 */
async function openHomeReady(page: Page) {
  const html = await (await page.request.get('/')).text();
  const waiting = new Set<string>();
  const received = new Set<string>();
  const lazyChunk = (url: string) =>
    url.includes('/_next/static/chunks/') && !html.includes(new URL(url).pathname);
  page.on('request', (request) => {
    if (lazyChunk(request.url())) waiting.add(request.url());
  });
  page.on('requestfinished', (request) => {
    if (waiting.delete(request.url())) received.add(request.url());
  });
  await page.goto('/');
  await waitForHydration(page);
  await expect.poll(() => received.size > 0 && waiting.size === 0).toBe(true);
}

/** 페이지 전체가 새로 열리면 사라지는 표시 */
async function markDocument(page: Page) {
  await page.evaluate(() => {
    document.documentElement.dataset.sameDocument = 'yes';
  });
}

/** 결과가 보이고 페이지를 새로 열지 않았다 */
async function expectResultKept(page: Page) {
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  await expect(page).toHaveURL(/\/saju$/);
  await expect(page.locator('html')).toHaveAttribute('data-same-document', 'yes');
}

test('입력하는 도중 새 배포: 미리 받은 화면이 오래돼도 결과가 나온다', async ({ page }) => {
  await page.clock.install();
  await openHomeReady(page);
  await markDocument(page);
  await swapDeployment(page);
  await fillBirth(page, SAMPLE_ENTRY);
  await page.clock.fastForward(LONG_INPUT);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expectResultKept(page);
});

test('첫 화면을 받은 직후 새 배포: 화면 데이터의 빌드가 달라도 결과가 나온다', async ({ page }) => {
  await page.route(/\/(saju)?(\?.*)?$/, otherBuild);
  await page.goto('/');
  await waitForHydration(page);
  await markDocument(page);
  await fillBirth(page, SAMPLE_ENTRY);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expectResultKept(page);
});

test('결과를 보는 도중 새 배포: 입력 고치기와 뒤로 가기에 입력이 남는다', async ({ page }) => {
  await page.route(/\/(saju)?(\?.*)?$/, otherBuild);
  await openResult(page);
  await page.waitForLoadState('networkidle');
  await markDocument(page);
  await swapDeployment(page);
  await page.getByRole('link', { name: '입력 고치기' }).first().click();
  await expect(page.getByLabel('태어난 해')).toHaveValue(SAMPLE_ENTRY.year);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expectResultKept(page);
  await page.goBack();
  await expect(page.getByLabel('태어난 해')).toHaveValue(SAMPLE_ENTRY.year);
});

test('결과 화면 코드를 못 받으면 입력을 그대로 두고 알리고, 다시 누르면 결과가 나온다', async ({
  page,
}) => {
  const html = await (await page.request.get('/')).text();
  let blocked = true;
  await page.route('**/_next/static/chunks/**', async (route) => {
    const own = html.includes(new URL(route.request().url()).pathname);
    if (blocked && !own) await route.fulfill({ status: 404 });
    else await route.fallback();
  });
  await page.goto('/');
  await waitForHydration(page);
  await markDocument(page);
  await fillBirth(page, SAMPLE_ENTRY);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByText('결과 화면을 불러오지 못했어요')).toBeVisible();
  await expect(page.getByLabel('태어난 해')).toHaveValue(SAMPLE_ENTRY.year);
  blocked = false;
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expectResultKept(page);
});

test('결과를 보는 도중 새 배포: 궁합·이름·자미두수·주역·날 고르기·집 살펴보기 화면도 미리 받아 두어 그대로 열린다 (T10.5, T11.4, T12.4, T13.4, T14.4, T15.3)', async ({
  page,
}) => {
  await openHomeReady(page);
  await markDocument(page);
  await fillBirth(page, SAMPLE_ENTRY);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expectResultKept(page);
  await swapDeployment(page);
  await openPartnerForm(page);
  await expect(page.locator('html')).toHaveAttribute('data-same-document', 'yes');
  await page.goBack();
  await expectResultKept(page);
  await page.getByRole('button', { name: '이름 보기' }).click();
  await expect(page.getByRole('heading', { name: '이름 풀이' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-same-document', 'yes');
  await page.goBack();
  await expectResultKept(page);
  await page.getByRole('button', { name: '자미두수 보기' }).click();
  await expect(page.locator('[data-ziwei-chart]')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-same-document', 'yes');
  await page.goBack();
  await expectResultKept(page);
  await page.getByRole('button', { name: '주역 점 보기' }).click();
  await expect(page.getByRole('heading', { name: '주역 점', level: 1 })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-same-document', 'yes');
  await page.goBack();
  await expectResultKept(page);
  await page.getByRole('button', { name: '날 고르기 보기' }).click();
  await expect(page.locator('[data-activity]')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-same-document', 'yes');
  await page.goBack();
  await expectResultKept(page);
  await page.getByRole('button', { name: '집 살펴보기 시작' }).click();
  await expect(page.locator('[data-house-area]')).toHaveCount(6);
  await expect(page.locator('html')).toHaveAttribute('data-same-document', 'yes');
});

test('궁합 화면 코드를 못 받으면 결과를 그대로 두고 알리고, 다시 누르면 열린다 (T10.5)', async ({
  page,
}) => {
  await openGunghap(page);
  const scripts = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((item) => new URL(item.name).pathname),
  );
  // 궁합 화면에만 있는 글이 든 조각을 찾아 그것만 막는다
  const chunks = [...new Set(scripts.filter((name) => name.includes('/chunks/')))];
  const texts = await Promise.all(
    chunks.map(async (name) => ({ name, text: await (await page.request.get(name)).text() })),
  );
  const own = texts.filter(({ text }) => text.includes('상대에게 알리고 넣어')).map((i) => i.name);
  expect(own).toHaveLength(1);
  let blocked = true;
  await page.route(`**${own[0] ?? ''}`, async (route) => {
    if (blocked) await route.fulfill({ status: 404 });
    else await route.fallback();
  });
  await openResult(page);
  await page.getByRole('button', { name: '궁합 보기' }).click();
  await expect(page.getByText('궁합 화면을 불러오지 못했어요')).toBeVisible();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  blocked = false;
  await openPartnerForm(page);
});

test('화면을 바꾸면 문서 제목이 바뀌고, 새로 고치면 입력은 지워진다', async ({ page }) => {
  await openResult(page);
  await expect(page).toHaveTitle('사주 풀이 — 코도사');
  await page.getByRole('link', { name: '코도사' }).click();
  await expect(page.getByRole('button', { name: '사주 보기' })).toBeVisible();
  await expect(page).toHaveTitle(/^코도사 — /);
  await page.goto('/saju');
  await expect(page.getByRole('heading', { name: '입력한 사주 정보가 없습니다' })).toBeVisible();
  await page.getByRole('link', { name: '사주 입력하기' }).click();
  await expect(page.getByLabel('태어난 해')).toHaveValue('');
});

test('Next가 주소 변화를 듣기 전에 눌러도 화면이 멈추지 않는다', async ({ page }) => {
  // Next가 pushState를 바꿔 끼우지 못하게 해, 이어받기 직후의 짧은 틈을 늘 만든다
  await page.addInitScript(() => {
    const original = window.history.pushState.bind(window.history);
    Object.defineProperty(window.history, 'pushState', {
      get: () => original,
      set: () => undefined,
    });
  });
  await page.goto('/saju');
  await page.getByRole('link', { name: '사주 입력하기' }).click();
  await fillBirth(page, SAMPLE_ENTRY);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  await page.goBack();
  await expect(page.getByLabel('태어난 해')).toHaveValue(SAMPLE_ENTRY.year);
});
