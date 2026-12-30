import { type Locator, type Page } from '@playwright/test';

import { expect, test } from './fixtures';
import {
  PARTNER_ENTRY,
  SAMPLE_ENTRY,
  addNamingPerson,
  fillBirth,
  enterThrows,
  openDaypick,
  openGunghap,
  openHouse,
  openWays,
  openIching,
  openNaming,
  openNamingFromHome,
  openZiwei,
  openPartnerForm,
  openResult,
  readName,
  switchMode,
  waitForHydration,
} from './helpers';

/**
 * 접근성 검사 (NFR-WEB-06, T6.5). 대비는 axe 없이 브라우저 안에서 잰다:
 * 글자색과 실제 배경(조상 배경을 겹쳐 칠한 색)을 1×1 캔버스에 칠해 sRGB로 읽고 WCAG 2 대비를 낸다.
 * 캔버스를 쓰는 까닭: Tailwind v4 색이 oklch()라 브라우저가 sRGB로 바꾼 값을 그대로 읽으려고.
 */

/** 대비 위반 한 건 */
interface ContrastViolation {
  readonly text: string;
  readonly ratio: number;
  readonly required: number;
}

/** 대비 검사 결과: 잰 글자 수와 위반 */
interface ContrastReport {
  readonly checked: number;
  /** 배경 그림 위라 재지 못한 글자 수 */
  readonly skipped: number;
  readonly violations: ContrastViolation[];
}

/** 보이는 글자(본문·입력값·자리 표시 글)의 대비 위반을 모은다 */
async function contrastReport(page: Page): Promise<ContrastReport> {
  // 모드 전환 뒤 색이 바뀌는 중(transition)이면 끝난 색을 잰다 (도중에 취소된 전환은 AbortError로 끝난다)
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((item) => item.finished.catch(() => undefined))),
  );
  return page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (context === null) throw new Error('캔버스를 쓸 수 없습니다');
    type Rgba = [number, number, number, number];
    const rgbaOf = (color: string): Rgba => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = '#000';
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const [r = 0, g = 0, b = 0, a = 0] = context.getImageData(0, 0, 1, 1).data;
      return [r, g, b, a / 255];
    };
    const over = (top: Rgba, bottom: Rgba): Rgba => {
      const [r, g, b, a] = top;
      return [
        r * a + bottom[0] * (1 - a),
        g * a + bottom[1] * (1 - a),
        b * a + bottom[2] * (1 - a),
        1,
      ];
    };
    const luminance = ([r, g, b]: Rgba) => {
      const channel = (value: number) => {
        const s = value / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
    };
    /** 요소 뒤의 실제 배경 (배경 그림이 있으면 null) */
    const backgroundOf = (element: Element): Rgba | null => {
      const layers: Rgba[] = [];
      for (let node: Element | null = element; node !== null; node = node.parentElement) {
        const style = getComputedStyle(node);
        if (style.backgroundImage !== 'none') return null;
        const color = rgbaOf(style.backgroundColor);
        if (color[3] > 0) layers.push(color);
        if (color[3] >= 1) break;
      }
      return layers.reduceRight<Rgba>((bottom, top) => over(top, bottom), [255, 255, 255, 1]);
    };
    const opacityOf = (element: Element) => {
      let opacity = 1;
      for (let node: Element | null = element; node !== null; node = node.parentElement) {
        opacity *= Number(getComputedStyle(node).opacity);
      }
      return opacity;
    };
    const visible = (element: Element) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return rect.width > 1 && rect.height > 1 && style.visibility === 'visible';
    };
    let checked = 0;
    let skipped = 0;
    const check = (element: Element, text: string, color: string): ContrastViolation[] => {
      const background = backgroundOf(element);
      if (background === null) {
        skipped += 1;
        return [];
      }
      checked += 1;
      const [r, g, b, a] = rgbaOf(color);
      const foreground = over([r, g, b, a * opacityOf(element)], background);
      const [light, dark] = [luminance(foreground), luminance(background)].sort((x, y) => y - x);
      const ratio = ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05);
      const style = getComputedStyle(element);
      const size = parseFloat(style.fontSize);
      const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
      const required = large ? 3 : 4.5;
      return ratio < required
        ? [{ text: text.slice(0, 40), ratio: Math.round(ratio * 100) / 100, required }]
        : [];
    };
    const violations: ContrastViolation[] = [];
    for (const element of document.querySelectorAll('body *')) {
      if (element.closest('[aria-hidden="true"], option, script, style, svg')) continue;
      if (element.matches(':disabled') || !visible(element)) continue;
      const text = [...element.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent ?? '')
        .join('')
        .trim();
      if (text !== '') violations.push(...check(element, text, getComputedStyle(element).color));
      if (
        element instanceof HTMLInputElement &&
        element.type !== 'checkbox' &&
        element.type !== 'radio'
      ) {
        if (element.value !== '')
          violations.push(...check(element, element.value, getComputedStyle(element).color));
        else if (element.placeholder !== '') {
          const placeholder = getComputedStyle(element, '::placeholder').color;
          violations.push(...check(element, `자리 표시: ${element.placeholder}`, placeholder));
        }
      }
    }
    return { checked, skipped, violations };
  });
}

/** 대비 위반만 */
async function contrastViolations(page: Page): Promise<ContrastViolation[]> {
  return (await contrastReport(page)).violations;
}

/** 접힌 칸을 모두 펼친다 (안에 든 글도 대비를 재려고) */
async function openAllDetails(page: Page) {
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
}

/** 결과 화면의 두 모드에서 대비 검사 */
async function resultReports(page: Page): Promise<Record<'easy' | 'expert', ContrastReport>> {
  await page.goto('/');
  await fillBirth(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  await openAllDetails(page);
  const easy = await contrastReport(page);
  await switchMode(page, '전문가 모드');
  await openAllDetails(page);
  const expert = await contrastReport(page);
  return { easy, expert };
}

test('대비 검사기 자체 확인: #999/흰 바탕(2.85:1)은 잡고 #767676(4.54:1)·큰 글자 #949494(3.03:1)는 통과', async ({
  page,
}) => {
  await page.setContent(`<body style="background:#fff">
    <p style="color:#999;font-size:16px">흐린 글</p>
    <p style="color:#767676;font-size:16px">경계 글</p>
    <p style="color:#949494;font-size:24px">큰 글</p>
    <div style="background:oklch(0.2 0 0)"><span style="color:oklch(0.35 0 0)">어두운 바탕</span></div>
  </body>`);
  const report = await contrastReport(page);
  expect(report).toMatchObject({ checked: 4, skipped: 0 });
  expect(report.violations.map((item) => item.text)).toEqual(['흐린 글', '어두운 바탕']);
  expect(report.violations[0]?.ratio).toBe(2.85);
});

test('글자 대비 WCAG AA: 입력 화면(빈 폼·오류·해외 칸) 위반 0건 (NFR-WEB-06)', async ({ page }) => {
  await page.goto('/');
  const empty = await contrastViolations(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByText('태어난 해를 입력하세요.')).toBeVisible();
  const errors = await contrastViolations(page);
  await page.getByRole('radiogroup', { name: '출생지 지역' }).getByText('해외').click();
  await page.getByLabel('나라').selectOption({ label: '미국' });
  await openAllDetails(page);
  const overseas = await contrastViolations(page);
  expect({ empty, errors, overseas }).toEqual({ empty: [], errors: [], overseas: [] });
});

test('글자 대비 WCAG AA: 결과 화면 두 모드(접힌 칸 펼침) 위반 0건 (NFR-WEB-06)', async ({
  page,
}) => {
  const { easy, expert } = await resultReports(page);
  expect({ easy: easy.violations, expert: expert.violations }).toEqual({ easy: [], expert: [] });
  // 화면 글 대부분을 쟀는지 (배경 그림 위 글만 빠진다)
  expect(easy.checked).toBeGreaterThan(200);
  expect(expert.checked).toBeGreaterThan(easy.checked);
  expect({ easy: easy.skipped, expert: expert.skipped }).toEqual({ easy: 0, expert: 0 });
  const counts = `쉬운 ${String(easy.checked)} · 전문가 ${String(expert.checked)}`;
  test.info().annotations.push({ type: '잰 글자', description: counts });
});

/**
 * Tab만 눌러 그 칸에 닿는다 (최대 70번: 주제 문단마다 '낱말 풀이' 접기(T8.5), 맨 위의 입력 고치기(T18.9)를 거친다).
 * 닿으면 초점 표시가 보이는지도 본다
 */
async function tabTo(page: Page, target: Locator) {
  for (let count = 0; count < 70; count += 1) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((element) => element === document.activeElement)) {
      const ring = await target.evaluate((element) => {
        const style = getComputedStyle(element);
        return style.outlineStyle !== 'none' || style.boxShadow !== 'none';
      });
      expect(ring, '초점 표시').toBe(true);
      return;
    }
  }
  throw new Error('Tab으로 닿지 못했습니다');
}

test('키보드만으로 입력 → 결과 → 모드 전환 (NFR-WEB-06, T6.5)', async ({ page }) => {
  await page.goto('/');
  await waitForHydration(page);
  await tabTo(page, page.getByLabel('태어난 해'));
  await page.keyboard.type(SAMPLE_ENTRY.year);
  await page.keyboard.press('Tab');
  await page.keyboard.type(SAMPLE_ENTRY.month);
  await page.keyboard.press('Tab');
  await page.keyboard.type(SAMPLE_ENTRY.day);
  await tabTo(page, page.getByLabel('태어난 시 (0~23시)'));
  await page.keyboard.type('14');
  await page.keyboard.press('Tab');
  await page.keyboard.type('30');
  // 라디오 묶음: Tab으로 들어가 화살표로 고른다
  await tabTo(page, page.getByRole('radio', { name: '남' }));
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: '여' })).toBeChecked();
  await tabTo(page, page.getByRole('combobox', { name: '출생지' }));
  await page.keyboard.type(SAMPLE_ENTRY.placeQuery);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('combobox', { name: '출생지' })).toHaveValue(SAMPLE_ENTRY.placeLabel);
  await tabTo(page, page.getByRole('button', { name: '사주 보기' }));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  await tabTo(page, page.getByRole('button', { name: '전문가 모드' }));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '전문가 모드' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('키보드로 결과 칸 바로가기와 접힌 칸을 연다', async ({ page, browserName }) => {
  await page.goto('/');
  await fillBirth(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  const nav = page.getByRole('navigation', { name: '결과 칸 바로가기' });
  const luck = nav.getByRole('link', { name: '운의 흐름' });
  // Safari는 기본 설정에서 Tab이 링크를 건너뛴다 (Option+Tab이면 간다). Playwright WebKit은 둘 다 건너뛰어
  // 초점을 직접 주고 Enter로 여는지만 본다. Option+Tab은 실기기 점검표에서 본다 (T6.7)
  if (browserName === 'webkit') await luck.focus();
  else await tabTo(page, luck);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#luck-title$/);
  // 접힌 칸은 전문가 모드에 있다 (T20.1에서 쉬운 모드의 낱말 풀이를 뺌)
  await switchMode(page, '전문가 모드');
  const summary = page.locator('details > summary').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('details').first()).toHaveAttribute('open', '');
});

/** 화면 낭독기가 읽는 구조: 제목 차례, 표·입력 칸 이름, 이미지 대체 글, 랜드마크 */
async function structureProblems(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const problems: string[] = [];
    // 숨긴 칸(이름 풀이에서 사주를 넣는 동안의 이름 칸)의 제목은 화면 읽기에도 없다
    const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(
      (heading) => heading.closest('[hidden]') === null,
    );
    if (headings.filter((heading) => heading.tagName === 'H1').length !== 1)
      problems.push('h1이 하나가 아님');
    headings.reduce((previous, heading) => {
      const level = Number(heading.tagName.slice(1));
      if (level > previous + 1) problems.push(`제목 단계 건너뜀: ${heading.textContent}`);
      return level;
    }, 0);
    const named = (element: Element) =>
      (element.getAttribute('aria-label') ?? '').trim() !== '' ||
      element.hasAttribute('aria-labelledby') ||
      ((element as { labels?: NodeList | null }).labels?.length ?? 0) > 0 ||
      (element.tagName === 'BUTTON' && element.textContent.trim() !== '');
    for (const control of document.querySelectorAll('input, select, textarea, button')) {
      if (!named(control)) problems.push(`이름 없는 입력: ${control.outerHTML.slice(0, 60)}`);
    }
    for (const table of document.querySelectorAll('table')) {
      if (!named(table) && table.querySelector('caption') === null) problems.push('이름 없는 표');
    }
    for (const image of document.querySelectorAll('img')) {
      if (!image.hasAttribute('alt'))
        problems.push(`대체 글 없는 이미지: ${image.src.slice(0, 40)}`);
    }
    // 오행 색칠에는 같은 줄에 오행 글자가 있다 (색으로만 구분하지 않는다). 쉬운 모드는 '나무'처럼 적는다 (T20.1)
    for (const colored of document.querySelectorAll('[class*="bg-element-"]')) {
      const row =
        colored.closest('li, tr, td, [data-element-row]') ?? colored.parentElement?.parentElement;
      if (!/[木火土金水]|[목화토금수]|나무|불|흙|쇠|물/.test(row?.textContent ?? '')) {
        problems.push(`글자 없는 오행 색: ${colored.className.slice(0, 40)}`);
      }
    }
    for (const landmark of ['header', 'main', 'footer']) {
      if (document.querySelector(landmark) === null) problems.push(`${landmark} 없음`);
    }
    return problems;
  });
}

test('화면 낭독기 구조: 제목 차례·표 이름·입력 칸 이름·랜드마크 (두 화면, 두 모드)', async ({
  page,
}) => {
  await page.goto('/');
  const form = await structureProblems(page);
  await fillBirth(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  const easy = await structureProblems(page);
  await switchMode(page, '전문가 모드');
  const expert = await structureProblems(page);
  expect({ form, easy, expert }).toEqual({ form: [], easy: [], expert: [] });
});

/** 가로로 넘치는지 */
async function overflows(page: Page): Promise<boolean> {
  return page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
}

test('글자 200%·320px 화면에서 가로 넘침 없음 (WCAG 1.4.4·1.4.10)', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  const narrowForm = await overflows(page);
  await fillBirth(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  const narrowResult = await overflows(page);
  // 데스크톱 1280px에서 200% 확대한 것과 같은 640px 화면에 글자 기본 크기 200%
  await page.setViewportSize({ width: 640, height: 800 });
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  const largeText = await overflows(page);
  expect({ narrowForm, narrowResult, largeText }).toEqual({
    narrowForm: false,
    narrowResult: false,
    largeText: false,
  });
});

/** 접힌 칸을 모두 펼친 지금 화면의 위반 */
async function problemsOf(page: Page) {
  await openAllDetails(page);
  return {
    contrast: await contrastViolations(page),
    structure: await structureProblems(page),
    overflows: await overflows(page),
  };
}

/** 위반이 없는 화면 */
const CLEAN = { contrast: [], structure: [], overflows: false };

test('이 기기에 기억하기: 대비·구조·320px 넘침 위반 0건 (켬, 기억함, 바꾸기, 지움, T18.4)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await waitForHydration(page);
  await fillBirth(page);
  await page.getByLabel('이 기기에 기억하기').check();
  const wanted = await problemsOf(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('heading', { name: '사주 풀이', level: 1 })).toBeVisible();
  await page.goto('/');
  const clear = page.getByRole('button', { name: '기억한 내용 지우기' });
  await expect(clear).toBeVisible();
  const remembered = await problemsOf(page);
  await page.getByLabel('태어난 해').fill('1962');
  await expect(page.getByLabel('지금 넣은 사주로 바꿔 기억하기')).toBeVisible();
  const replacing = await problemsOf(page);
  await clear.click();
  await expect(page.getByText('기억한 내용을 지웠어요.')).toBeVisible();
  const cleared = await problemsOf(page);
  expect({ wanted, remembered, replacing, cleared }).toEqual({
    wanted: CLEAN,
    remembered: CLEAN,
    replacing: CLEAN,
    cleared: CLEAN,
  });
});

test('출생지 목록: 대비·구조·320px 넘침 위반 0건 (시·도, 그 안의 시·군, 못 찾음, T18.10)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await waitForHydration(page);
  const place = page.getByRole('combobox', { name: '출생지' });
  await place.click();
  await expect(page.getByRole('option')).toHaveCount(17);
  const provinces = await problemsOf(page);
  await page.getByRole('option', { name: '강원' }).click();
  await place.click();
  await expect(page.getByRole('option', { name: '강원특별자치도 강릉시' })).toBeVisible();
  const members = await problemsOf(page);
  await place.fill('없는동네');
  await expect(page.getByText(/찾는 이름이 없어요/)).toBeVisible();
  const missing = await problemsOf(page);
  expect({ provinces, members, missing }).toEqual({
    provinces: CLEAN,
    members: CLEAN,
    missing: CLEAN,
  });
});

test('날 고르기 화면: 대비·구조·320px 넘침 위반 0건 (접힌 칸 펼침, 두 모드, T13.4)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openDaypick(page);
  await page.getByText('이사', { exact: true }).click();
  await page.getByRole('button', { name: '다음 달' }).click();
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  const easy = await problemsOf(page);
  await switchMode(page, '전문가 모드');
  const expert = await problemsOf(page);
  expect({ easy, expert }).toEqual({ easy: CLEAN, expert: CLEAN });
});

test('집 살펴보기 화면: 대비·구조·320px 넘침 위반 0건 (고르기 전, 결과 두 모드, T15.3)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openHouse(page);
  const before = await problemsOf(page);
  await page.getByLabel('거실의 큰 창이 보는 쪽').selectOption('남쪽');
  await page.getByLabel('현관문이 있는 쪽').selectOption('북쪽');
  await page.getByLabel('태어난 해').selectOption('1984년');
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  await page.getByText('불편해요', { exact: true }).click();
  await page.getByText('온전해요', { exact: true }).click();
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  const easy = await problemsOf(page);
  await switchMode(page, '전문가 모드');
  const expert = await problemsOf(page);
  expect({ before, easy, expert }).toEqual({ before: CLEAN, easy: CLEAN, expert: CLEAN });
});

test('방향 고르기 화면: 대비·구조·320px 넘침 위반 0건 (지금, 가려는 쪽을 고른 뒤, T19.1)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openWays(page);
  const now = await problemsOf(page);
  const target = page.getByRole('radiogroup', { name: '가려는 쪽' });
  await target.getByText('남동쪽', { exact: true }).click();
  await page.getByRole('button', { name: '다음 날' }).click();
  const planned = await problemsOf(page);
  await switchMode(page, '전문가 모드');
  const expert = await problemsOf(page);
  expect({ now, planned, expert }).toEqual({ now: CLEAN, planned: CLEAN, expert: CLEAN });
});

test('자미두수 화면: 대비·구조·320px 넘침 위반 0건 (접힌 칸 펼침, 두 모드, T14.4)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openZiwei(page);
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  const easy = await problemsOf(page);
  await switchMode(page, '전문가 모드');
  const expert = await problemsOf(page);
  expect({ easy, expert }).toEqual({ easy: CLEAN, expert: CLEAN });
});

test('주역 점 화면: 대비·구조·320px 넘침 위반 0건 (던지기 전, 직접 넣기, 결과 두 모드, T12.4)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openIching(page);
  const before = await problemsOf(page);
  await enterThrows(page, [3, 0, 1, 2, 1, 2]);
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  const easy = await problemsOf(page);
  await switchMode(page, '전문가 모드');
  const expert = await problemsOf(page);
  expect({ before, easy, expert }).toEqual({ before: CLEAN, easy: CLEAN, expert: CLEAN });
});

test('이름 풀이 화면: 대비·구조·320px 넘침 위반 0건 (입력 오류, 결과 두 모드, T11.4)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openNaming(page, '남궁', '건우');
  await page.getByLabel('건', { exact: true }).selectOption('健');
  await page.getByLabel('우', { exact: true }).selectOption('宇');
  await expect(page.locator('[data-name-number]')).toHaveCount(4);
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) details.open = true;
  });
  const easy = await problemsOf(page);
  await switchMode(page, '전문가 모드');
  const expert = await problemsOf(page);
  await readName(page, '', 'A');
  await expect(page.getByText('성을 한글 한두 글자로 넣어 주세요.')).toBeVisible();
  const invalid = await problemsOf(page);
  expect({ easy, expert, invalid }).toEqual({ easy: CLEAN, expert: CLEAN, invalid: CLEAN });
});

test('이름 풀이의 사람 넣기: 대비·구조·320px 넘침 위반 0건 (입력 오류, 부모와 함께 본 결과, T11.10)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openNamingFromHome(page);
  await page.getByRole('button', { name: '어머니: 사주 넣기' }).click();
  await page.getByRole('button', { name: '이 사주로 함께 보기' }).click();
  await expect(page.getByText('빨간 글이 있는 칸을 확인해 주세요')).toBeVisible();
  const form = await problemsOf(page);
  await page.getByRole('button', { name: '넣지 않고 돌아가기' }).click();
  await addNamingPerson(page, '이름 주인', SAMPLE_ENTRY);
  await addNamingPerson(page, '아버지', PARTNER_ENTRY);
  await readName(page, '남궁', '건우');
  await expect(page.locator('[data-name-block="family"]')).toBeVisible();
  const result = await problemsOf(page);
  expect({ form, result }).toEqual({ form: CLEAN, result: CLEAN });
});

test('궁합 화면: 대비·구조·320px 넘침 위반 0건 (상대 입력, 결과 두 모드, T10.5)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openResult(page);
  await openPartnerForm(page);
  await page.getByRole('button', { name: '두 사주 견주기' }).click();
  await expect(page.getByText('빨간 글이 있는 칸을 확인해 주세요')).toBeVisible();
  const form = await problemsOf(page);
  await openGunghap(page);
  const easy = await problemsOf(page);
  await switchMode(page, '전문가 모드');
  const expert = await problemsOf(page);
  expect({ form, easy, expert }).toEqual({ form: CLEAN, easy: CLEAN, expert: CLEAN });
});
