/**
 * 쉬운 모드의 말 (T20.1, T20.2, FR-MODE-04): 모든 화면을 쉬운 모드로 열고 접힌 칸까지 펴서, 한자와 역학 낱말이
 * 글로 나오지 않는지 본다. 그림 장식(aria-hidden)과, 이름에 쓸 한자를 고르는 칸은 뺀다.
 */
import { findHardWords } from '@yeoksul/knowledge/expression';
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';
import {
  addNamingPerson,
  enterThrows,
  openDaypick,
  openGunghap,
  openHouse,
  openIching,
  openNamingFromHome,
  openResult,
  openWays,
  openZiwei,
  readName,
  SAMPLE_ENTRY,
  switchMode,
  type BirthEntry,
} from './helpers';

/** 글로 치지 않는 곳: 장식, 이름의 한자를 고르고 보이는 칸 */
const SKIPPED = '[aria-hidden="true"], script, style, .font-hanja, [data-hanja-picker]';

/** 접힌 칸까지 편 화면의 글 줄 */
async function linesOf(page: Page): Promise<string[]> {
  return page.evaluate((skipped) => {
    for (const details of document.querySelectorAll('details')) details.open = true;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const lines: string[] = [];
    while (walker.nextNode() !== null) {
      const node = walker.currentNode;
      if (node.parentElement?.closest(skipped) === null) lines.push(node.textContent ?? '');
    }
    return lines.filter((line) => line.trim() !== '');
  }, SKIPPED);
}

/** 쉬운 모드 화면에 어려운 말이 없다 */
async function expectPlain(page: Page) {
  const lines = await linesOf(page);
  expect(lines.length).toBeGreaterThan(20);
  const hard = lines.flatMap((line) => findHardWords(line).map((word) => `${word} ← ${line}`));
  expect(hard).toEqual([]);
}

/** 풀이가 서로 다른 사람들: 시각 모름, 자정 무렵, 아이, 어른 */
const PEOPLE: readonly BirthEntry[] = [
  { ...SAMPLE_ENTRY, time: null },
  { ...SAMPLE_ENTRY, year: '1968', month: '11', day: '2', time: '23:40' },
  { ...SAMPLE_ENTRY, year: '1985', month: '2', day: '4', time: '05:10' },
  { ...SAMPLE_ENTRY, year: '2019', month: '8', day: '21', time: '11:20' },
];

test('첫 화면, 사주 결과, 궁합, 자미두수', async ({ page }) => {
  await page.goto('/');
  await expectPlain(page);
  await openResult(page);
  await expectPlain(page);
  await openGunghap(page);
  await expectPlain(page);
  await openZiwei(page);
  await expectPlain(page);
});

for (const person of PEOPLE) {
  test(`사주 결과: ${person.year}년 ${person.time ?? '시각 모름'}`, async ({ page }) => {
    await openResult(page, person);
    await expectPlain(page);
  });
}

test('작명, 주역 점', async ({ page }) => {
  await openNamingFromHome(page);
  await addNamingPerson(page, '이름 주인', SAMPLE_ENTRY);
  await readName(page, '김', '서연');
  await expect(page.locator('[data-name-report]')).toBeVisible();
  await expectPlain(page);
  await openIching(page);
  await enterThrows(page, [2, 1, 3, 2, 1, 2]);
  await expect(page.locator('[data-iching-result]')).toBeVisible();
  await expectPlain(page);
});

test('날 고르기, 방향 고르기, 집 살펴보기', async ({ page }) => {
  await openDaypick(page);
  await expectPlain(page);
  await openWays(page);
  await expectPlain(page);
  await openHouse(page);
  await page.getByLabel('태어난 해').selectOption('1984년');
  await page.getByText('남', { exact: true }).click();
  await expect(page.locator('[data-house-person]')).toBeVisible();
  await expectPlain(page);
});

test('전문가 모드에는 한자와 십신이 그대로 나온다', async ({ page }) => {
  await openResult(page);
  await switchMode(page, '전문가 모드');
  const text = (await linesOf(page)).join('\n');
  for (const word of ['庚', '일간', '십신', '용신', '대운', '지장간']) expect(text).toContain(word);
});
