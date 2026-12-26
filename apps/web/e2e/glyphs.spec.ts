import { expect, test } from '@playwright/test';

import { webfontText } from '../src/lib/hanja-forms';
import { waitForHydration } from './helpers';
import { knowledgeHanja } from './knowledge-hanja';

/** 화면에 나오는 한자: 지식 데이터 한자에서 웹폰트에 없는 간체자를 정자로 바꾼 것 (T3.9) */
function displayedHanja(): string[] {
  return [...new Set(knowledgeHanja().map(webfontText))].sort();
}

/** 웹폰트 한 면: 글꼴 이름과 unicode-range */
interface FontFaceInfo {
  readonly family: string;
  readonly unicodeRange: string;
}

/** 'U+4E00-4E0F, U+4E34' → 코드 포인트 범위 목록 */
function parseUnicodeRange(range: string): [number, number][] {
  if (range.trim() === '') return [];
  return range.split(',').map((part) => {
    const [start = '0', end] = part.trim().replace(/^U\+/i, '').split('-');
    if (start.includes('?')) {
      return [
        Number.parseInt(start.replaceAll('?', '0'), 16),
        Number.parseInt(start.replaceAll('?', 'F'), 16),
      ];
    }
    return [Number.parseInt(start, 16), Number.parseInt(end ?? start, 16)];
  });
}

/** 글자가 어느 면의 unicode-range에 드는지 */
function covers(faces: readonly FontFaceInfo[], character: string): boolean {
  const codePoint = character.codePointAt(0) ?? 0;
  return faces.some((face) =>
    parseUnicodeRange(face.unicodeRange).some(
      ([start, end]) => codePoint >= start && codePoint <= end,
    ),
  );
}

test('지식 데이터의 한자 전부가 Noto Serif KR 또는 TC 웹폰트 조각에 있다 (깨짐 0건, NFR-WEB-03)', async ({
  page,
}) => {
  await page.goto('/');
  const faces = await page.evaluate(() =>
    [...document.styleSheets].flatMap((sheet) =>
      [...sheet.cssRules]
        .filter((rule): rule is CSSFontFaceRule => rule instanceof CSSFontFaceRule)
        .map((rule) => ({
          family: rule.style.getPropertyValue('font-family'),
          unicodeRange: rule.style.getPropertyValue('unicode-range'),
        })),
    ),
  );
  // next/font의 'Fallback' 면은 기기 글꼴(local) 대체라 unicode-range가 없으므로 뺀다
  const webFaces = faces.filter((face) => !face.family.includes('Fallback'));
  const korean = webFaces.filter((face) => face.family.includes('Noto Serif KR'));
  const traditional = webFaces.filter((face) => face.family.includes('Noto Serif TC'));
  expect(korean.length).toBeGreaterThan(100);
  expect(traditional.length).toBeGreaterThan(100);
  const hanja = displayedHanja();
  expect(hanja.length).toBeGreaterThanOrEqual(258);
  const missing = hanja.filter(
    (character) => !covers(korean, character) && !covers(traditional, character),
  );
  expect(missing).toEqual([]);
  const traditionalOnly = hanja.filter((character) => !covers(korean, character));
  test.info().annotations.push({ type: 'TC로 채운 한자', description: traditionalOnly.join(' ') });
});

test('지식 데이터의 한자를 font-hanja로 그리면 필요한 웹폰트가 모두 내려받아진다', async ({
  page,
}) => {
  await page.goto('/');
  // 이어받기 전에 붙인 요소는 React가 지운다
  await waitForHydration(page);
  const text = displayedHanja().join('');
  // 한자 덩어리를 본문에 붙이고 그 글꼴로 load → check. WebKit은 두 가지가 가끔 어긋난다 (T7.9).
  // - 조각이 200개 넘게 걸린 load를 일부만 부르고 끝낸다 (12번 중 1번, 191개가 'unloaded'로 남음)
  // - 이어받은 뒤에도 React가 본문을 다시 그리며 붙인 덩어리를 지울 때가 있다
  // 그래서 볼 때마다 덩어리가 없으면 다시 붙이고, 다 받아질 때까지 load → check를 되풀이한다
  const loadAll = () =>
    page.evaluate(async (glyphs) => {
      let block = document.querySelector<HTMLElement>('[data-testid="all-hanja"]');
      if (block === null) {
        block = document.createElement('p');
        block.className = 'font-hanja text-2xl break-all';
        block.dataset.testid = 'all-hanja';
        block.textContent = glyphs;
        document.querySelector('main')?.append(block);
      }
      const family = getComputedStyle(block).fontFamily;
      await document.fonts.load(`24px ${family}`, glyphs);
      await document.fonts.ready;
      return document.fonts.check(`24px ${family}`, glyphs);
    }, text);
  await expect.poll(loadAll).toBe(true);
  // 스크린샷 직전에도 덩어리가 있는지 확인한다
  await expect.poll(loadAll).toBe(true);
  await page
    .locator('[data-testid="all-hanja"]')
    .screenshot({ path: 'test-results/all-hanja.png' });
});
