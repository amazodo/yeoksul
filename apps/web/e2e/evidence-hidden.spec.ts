/**
 * 근거 숨김 (T17.1): 모든 화면을 두 모드로 열고 접힌 칸까지 펴서, 근거 보기·책 이름·카드 ID·자료 ID와
 * '참고 (근거와 셈법)' 칸이 보이지 않는지 본다. 근거를 다시 보이면(FEATURES.evidence) 건너뛴다.
 */
import type { Page } from '@playwright/test';

import { FEATURES } from '../src/lib/feature-flags';

import { expect, test } from './fixtures';
import {
  addNamingPerson,
  enterThrows,
  openDaypick,
  openGunghap,
  openHouse,
  openWays,
  openIching,
  openNamingFromHome,
  openResult,
  openZiwei,
  readName,
  SAMPLE_ENTRY,
  switchMode,
} from './helpers';

test.skip(FEATURES.evidence, '근거를 다시 보이게 했다');

/** 근거라는 말, 책 이름과 인용 부호, 자료 ID, 작업 번호, 카드 ID */
const EVIDENCE =
  /근거|셈법|[『「]|\b[A-Z]{2}-[A-Z]\d+|\bT\d+\.\d|\b(?:naming|gunghap|daypick|house|qimen|iching|ziwei|luck|relationship)-[a-z]+/u;

/** 두 모드에서 접힌 칸까지 편 화면의 글에 근거가 없다 */
async function expectNoEvidence(page: Page) {
  for (const mode of ['쉬운 모드', '전문가 모드'] as const) {
    await switchMode(page, mode);
    await page.evaluate(() => {
      for (const details of document.querySelectorAll('details')) details.open = true;
    });
    const lines = (await page.locator('body').innerText()).split('\n');
    expect(lines.filter((line) => EVIDENCE.test(line))).toEqual([]);
    await expect(page.locator('[data-reference], [data-evidence]')).toHaveCount(0);
  }
}

test('첫 화면과 사주 결과, 궁합, 자미두수에 근거가 보이지 않는다', async ({ page }) => {
  await page.goto('/');
  await expectNoEvidence(page);
  await openResult(page);
  await expectNoEvidence(page);
  await openGunghap(page);
  await expectNoEvidence(page);
  await openZiwei(page);
  await expectNoEvidence(page);
});

test('작명, 주역 점, 날 고르기, 방향 고르기, 집 살펴보기에 근거가 보이지 않는다', async ({
  page,
}) => {
  await openNamingFromHome(page);
  await addNamingPerson(page, '이름 주인', SAMPLE_ENTRY);
  await readName(page, '김', '서연');
  await expect(page.locator('[data-name-report]')).toBeVisible();
  await expectNoEvidence(page);
  await openIching(page);
  await enterThrows(page, [2, 1, 3, 2, 1, 2]);
  await expect(page.locator('[data-iching-result]')).toBeVisible();
  await expectNoEvidence(page);
  await openDaypick(page);
  await expectNoEvidence(page);
  await openWays(page);
  await expect(page.locator('[data-way-answer]')).toBeVisible();
  await expectNoEvidence(page);
  await openHouse(page);
  await page.getByLabel('태어난 해').selectOption('1984년');
  await page.getByText('남', { exact: true }).click();
  await expect(page.locator('[data-house-person]')).toBeVisible();
  await expectNoEvidence(page);
});
