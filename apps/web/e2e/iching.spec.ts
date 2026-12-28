/**
 * 주역 점 화면 (T12.4, FR-IC-01~06): 첫 화면에서 바로 열기, 화면에서 던지기, 직접 던진 동전 넣기, 변효에 따른 읽는 괘,
 * 전문가 모드, 저장하지 않음, 360px 넘침 없음. 대비·구조는 accessibility.spec에서 본다.
 */
import { type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { enterThrows, openIching, openResult, switchMode } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;

test.use({ viewport: MOBILE });

/** 문서 가로 넘침(px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 나온 괘의 이름 */
function hexagramTitles(page: Page) {
  return page.locator('[data-hexagram-title]');
}

test('생년월일 없이 첫 화면에서 열고, 여섯 번 던지면 괘가 나온다. 다시 던지면 처음부터', async ({
  page,
}) => {
  await openIching(page);
  await expect(page).toHaveTitle('주역 점 — 코도사');
  await expect(page).toHaveURL(/\/iching$/);
  for (const count of [1, 2]) {
    await page.getByRole('button', { name: /^동전 세 개 던지기/ }).click();
    await expect(page.locator('[data-throws]')).toHaveAttribute('data-throws', String(count));
  }
  await expect(hexagramTitles(page)).toHaveCount(0);
  await page.getByRole('button', { name: '남은 것 한꺼번에 던지기' }).click();
  await expect(page.locator('[data-throws]')).toHaveAttribute('data-throws', '6');
  await expect(hexagramTitles(page).first()).toBeVisible();
  await expect(page.getByRole('button', { name: /^동전 세 개 던지기/ })).toHaveCount(0);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await page.getByRole('button', { name: '새 물음으로 다시 던지기' }).click();
  await expect(page.locator('[data-throws]')).toHaveAttribute('data-throws', '0');
  await expect(hexagramTitles(page)).toHaveCount(0);
});

test('직접 던진 동전: 첫 번째가 맨 아래 줄이고, 변한 수에 따라 중심으로 읽을 괘가 달라진다', async ({
  page,
}) => {
  await openIching(page);
  await enterThrows(page, [3, 1, 1, 1, 1, 1]);
  await expect(hexagramTitles(page)).toHaveText(['중천건(重天乾) — 하늘', /^천풍구/]);
  await expect(page.getByRole('img', { name: /중천건.*아래부터 양, 변함 \/ 양/ })).toBeVisible();
  const original = page.getByRole('region', { name: '처음 나온 괘' });
  await expect(original).toContainText('이 괘를 중심으로 읽어요');
  await enterThrows(page, [3, 3, 3, 3, 1, 1]);
  await expect(page.getByRole('region', { name: '바뀐 괘' })).toContainText(
    '이 괘를 중심으로 읽어요',
  );
  await enterThrows(page, [1, 1, 1, 2, 2, 2]);
  await expect(hexagramTitles(page)).toHaveText(['지천태(地天泰) — 통함']);
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  await expect(page.locator('[data-fortune-score]')).toContainText(/\d+점/);
  await expect(page.locator('[data-score-basis]')).toContainText('이 서비스가 정한 기준');
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('전문가 모드는 원문과 카드 ID를 보이고, 새로 고치면 결과가 남지 않는다', async ({ page }) => {
  await openIching(page);
  await enterThrows(page, [0, 0, 0, 0, 0, 0]);
  await switchMode(page, '전문가 모드');
  await page.locator('[data-reference] summary').click();
  await expect(page.locator('[data-iching-point="iching-hexagram-02"]')).not.toContainText(
    '利牝馬之貞',
  );
  await expect(page.locator('[data-evidence-card="iching-hexagram-02"]')).toContainText(
    '利牝馬之貞',
  );
  await expect(page.locator('[data-evidence-card="iching-read-all-heaven-earth"]')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: '주역 점', level: 1 })).toBeVisible();
  await expect(hexagramTitles(page)).toHaveCount(0);
  await page.getByRole('link', { name: '첫 화면으로' }).click();
  await expect(page.getByRole('button', { name: '사주 보기' })).toBeVisible();
});

test('내 사주를 본 뒤에도 열리고, 돌아가면 내 사주가 그대로 있다', async ({ page }) => {
  await openResult(page);
  await page.getByRole('button', { name: '주역 점 보기' }).click();
  await expect(page.getByRole('heading', { name: '주역 점', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: '내 사주로 돌아가기' }).click();
  await expect(page.getByRole('heading', { name: '사주 원국' })).toBeVisible();
});

test('던질 때마다 동전 세 닢이 나오고 괘가 아래부터 한 줄씩 쌓인다. 다시 던지면 비운다 (T16.3)', async ({
  page,
}) => {
  await openIching(page);
  await expect(page.getByRole('img', { name: '아직 비어 있는 여섯 줄' })).toBeVisible();
  await page.getByRole('button', { name: '동전 세 개 던지기 (1/6)' }).click();
  const progress = page.locator('[data-cast-progress]');
  await expect(progress).toHaveAttribute('data-cast-progress', '1');
  await expect(page.getByText(/^(앞|뒤)$/)).toHaveCount(3);
  await expect(page.getByRole('img', { name: /^아래부터 쌓인 줄: [^/]+$/ })).toBeVisible();
  await page.getByRole('button', { name: '남은 것 한꺼번에 던지기' }).click();
  await expect(progress).toHaveAttribute('data-cast-progress', '6');
  const title = await page.locator('[data-hexagram-title]').first().innerText();
  await expect(progress).toContainText(title);
  await page.getByRole('button', { name: '새 물음으로 다시 던지기' }).click();
  await expect(progress).toHaveAttribute('data-cast-progress', '0');
});
