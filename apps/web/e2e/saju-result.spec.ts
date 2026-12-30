import { type Page, type Request, type Route } from '@playwright/test';

import { REFINE_PATH } from '../src/features/refine/contract';

import { expect, REFINE_ON, test } from './fixtures';
import {
  SAMPLE_ENTRY,
  chartPillars,
  fillBirth,
  jsonKeys,
  openResult,
  switchMode,
  type BirthEntry,
} from './helpers';

/** 근거 표기: '근거 보기', '근거: SJ-P36 …', 카드 ID, 자료 ID, 책 이름 (T17.1에서 숨겼다) */
const EVIDENCE = /근거|카드 [a-z]+-|[A-Z]{2}-[A-Z]\d+|[『「]/;

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;
/** 결과 표시 시간 한도 (NFR-WEB-05) */
const RESULT_LIMIT_MS = 1000;

test.use({ viewport: MOBILE });

/** 2024-02-04(입춘 날) 시각 모름 서울 종로구 */
const IPCHUN_UNKNOWN: BirthEntry = {
  ...SAMPLE_ENTRY,
  year: '2024',
  month: '2',
  day: '4',
  time: null,
};

/** 요청에 들어가면 안 되는 입력값: 생년, 시각, 출생지 이름 */
const LEAK_PATTERN = /1990|14:30|오후 2시|종로/;

/** AI 다듬기 흉내에 쓰는 글 */
const REFINED_TEXT = 'AI가 다듬은 글이에요.';

/** URL 인코딩을 풀어 본다 (잘못된 % 표기면 그대로) */
function safeDecode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

/** 문서와 원국표의 가로 넘침(px) */
async function horizontalOverflow(page: Page) {
  return page.evaluate(() => {
    const table = document.querySelector('table');
    return {
      page: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      chartRight: Math.ceil(table?.getBoundingClientRect().right ?? Infinity),
    };
  });
}

/**
 * 맨 위로 올려 전체 화면을 찍는다. 긴 전문가 모드 화면이 배율 2배 기기에서 사진 한도(한 변 32,767픽셀)를
 * 넘지 않게 CSS 픽셀 크기로 찍는다 (T10.5)
 */
async function screenshot(page: Page, name: string) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await page.screenshot({
    path: `test-results/${name}.png`,
    fullPage: true,
    scale: 'css',
    animations: 'disabled',
  });
}

test('360px: 쉬운·전문가 모드 모두 원국표 가로 스크롤 없음 (NFR-WEB-02, FR-CHART-01)', async ({
  page,
}) => {
  await openResult(page);
  expect(await chartPillars(page)).toEqual(['癸未', '庚辰', '辛巳', '庚午']);
  const easyTable = page.getByRole('table', { name: /내 여덟 글자/ });
  await expect(easyTable.getByRole('cell', { name: /무쇠\s*쇠/ }).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: '계산 과정' })).toHaveCount(0);
  expect(await horizontalOverflow(page)).toEqual({ page: 0, chartRight: expect.any(Number) });
  expect((await horizontalOverflow(page)).chartRight).toBeLessThanOrEqual(MOBILE.width);
  await screenshot(page, 'saju-easy-360');

  await switchMode(page, '전문가 모드');
  await expect(page.getByRole('heading', { name: '계산 과정' })).toBeVisible();
  const steps = page.getByRole('list').filter({ hasText: '적용 절기' }).getByRole('listitem');
  await expect(steps).toHaveCount(8);
  await expect(page.getByText(/입하\(立夏\) 절입 1990년 5월 6일 03:35/)).toBeVisible();
  await expect(page.locator('[data-settings-differ]')).toHaveText(
    '계산 기준: 기본 프로파일 · 자시 정자시 · 진태양시 경도 보정',
  );
  const table = page.getByRole('table', { name: /사주 원국표/ });
  await expect(table.getByRole('cell', { name: /庚\s*경\s*양 · 금\(金\)/ }).first()).toBeVisible();
  await expect(page.getByText('3글자', { exact: true })).toBeVisible();
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await screenshot(page, 'saju-expert-360');
});

test('계산과 표시가 1초 안에 끝난다 (NFR-WEB-05)', async ({ page }) => {
  await page.goto('/');
  await fillBirth(page);
  const started = Date.now();
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByRole('table', { name: /내 여덟 글자/ })).toBeVisible();
  const shownMs = Date.now() - started;
  const calcMs = Number(await page.locator('[data-calc-ms]').getAttribute('data-calc-ms'));
  test
    .info()
    .annotations.push(
      { type: '계산 시간', description: `${String(calcMs)}ms` },
      { type: '누르고 여덟 글자가 보일 때까지', description: `${String(shownMs)}ms` },
    );
  expect(calcMs).toBeLessThan(RESULT_LIMIT_MS);
  expect(shownMs).toBeLessThan(RESULT_LIMIT_MS);
});

test('입춘 날 시각 모름: 이유와 가능한 사주를 모두 보여 준다 (FR-CAL-11·12)', async ({ page }) => {
  await openResult(page, IPCHUN_UNKNOWN);
  // 쉬운 모드는 한자 없이 쉬운 말로 (T18.9)
  const easy = page.getByRole('region', { name: '태어난 때에 따라 사주가 달라질 수 있어요' });
  await expect(
    easy.getByText('오후 5시 27분이 지나 태어났다면 해·달의 글자가 달라져요.'),
  ).toBeVisible();
  await expect(easy.getByRole('listitem').filter({ hasText: '큰 나무·용' })).toHaveCount(2);
  await expect(easy).not.toContainText(/[\u4e00-\u9fff]/u);
  await expect(easy.getByText(/태어난 시각을 알게 되면/)).toBeVisible();
  expect(await chartPillars(page)).toEqual(['??', '戊戌', '乙丑', '癸卯']);

  await switchMode(page, '전문가 모드');
  const notice = page.getByRole('region', { name: /경계 근처 출생/ });
  await expect(
    notice.getByText('시계로 17:27 이후에 태어났다면 연주·월주가 달라집니다.'),
  ).toBeVisible();
  await expect(
    notice.getByText('시계로 23:32 이후에 태어났다면 연주·월주·일주가 달라집니다.'),
  ).toBeVisible();
  const candidates = notice.getByRole('listitem').filter({ hasText: '甲辰' });
  await expect(candidates).toHaveCount(2);
  await expect(notice.getByText('경계와 -327.00분')).toBeVisible();
  await expect(notice).not.toContainText(EVIDENCE);
  const stemTenGods = page.locator('[data-detail="stem-ten-god"] td');
  await expect(stemTenGods).toHaveText(['모름', '일간', '정관', '정재']);
  expect(await chartPillars(page)).toEqual(['??', '戊戌', '乙丑', '癸卯']);
  await screenshot(page, 'saju-boundary-expert-360');
});

test('쉬운 모드: 여덟 글자는 자연과 동물로, 다섯 기운과 타고난 별. 원국 풀이는 없다 (T20.1)', async ({
  page,
}) => {
  await openResult(page);
  const chart = page.getByRole('table', { name: /내 여덟 글자/ });
  await expect(chart.locator('[data-pillar="day"]')).toHaveText(['나무쇠쇠', '용흙']);
  await expect(chart.locator('[data-pillar="hour"]')).toHaveText(['봄비물', '양흙']);
  const elements = page.locator('[data-elements]');
  await expect(elements).toContainText('쇠가 3개로 가장 많고, 나무는 하나도 없어요.');
  const stars = page.getByRole('region', { name: '타고난 별' });
  expect(await stars.locator('[data-star]').count()).toBeGreaterThan(0);
  await expect(stars).not.toContainText(EVIDENCE);
  await expect(page.locator('[data-detail]')).toHaveCount(0);
  for (const name of ['원국 풀이', '강약과 용신', /신살/]) {
    await expect(page.getByRole('region', { name })).toHaveCount(0);
  }
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await screenshot(page, 'saju-reading-easy-360');
});

test('원국 풀이 전문가 모드: 십신·지장간·12운성 줄, 공망·신살, 근거 표기 없음 (T1.15, T17.1)', async ({
  page,
}) => {
  await openResult(page);
  await switchMode(page, '전문가 모드');
  await expect(page.locator('[data-detail="hidden-stems"] td')).toHaveText([
    '丁乙己',
    '乙癸戊',
    '戊庚丙',
    '丙己丁',
  ]);
  await expect(page.locator('[data-detail="twelve-stage"] td')).toHaveText([
    '관대',
    '양',
    '장생',
    '목욕',
  ]);
  const reading = page.getByRole('region', { name: '원국 풀이' });
  await expect(reading).not.toContainText(EVIDENCE);
  await expect(reading.getByRole('heading', { name: '12운성 (일간 기준)' })).toBeVisible();
  await expect(reading.getByText('일주 기준 공망 申酉: 원국에 없음')).toBeVisible();
  const sinsal = page.getByRole('region', { name: '참고 정보: 신살 3건' });
  await expect(sinsal.getByText('시지 (일간·일지 기준), 시지 (연간·연지 기준)')).toBeVisible();
  const overflow = await horizontalOverflow(page);
  expect(overflow.page).toBeLessThanOrEqual(0);
  expect(overflow.chartRight).toBeLessThanOrEqual(MOBILE.width);
  await screenshot(page, 'saju-reading-expert-360');
});

test('신살 2군: 전문가 모드에서만 전체 신살 (T2.3)', async ({ page }) => {
  await openResult(page);
  await expect(page.locator('[data-sinsal-group="2"]')).toHaveCount(0);
  await switchMode(page, '전문가 모드');
  const sinsal = page.getByRole('region', { name: '참고 정보: 신살 3건' });
  await expect(sinsal.getByRole('heading', { name: '원국의 신살' })).toBeVisible();
  const group2 = sinsal.getByRole('heading', { name: '전체 신살 (2군) 11건' });
  await expect(group2).toBeVisible();
  await expect(sinsal.getByText('월간 (월지 기준)')).toBeHidden();
  await group2.click();
  await expect(sinsal.getByText('월간 (월지 기준)')).toBeVisible();
  await expect(sinsal.getByText('연간·일간 (월지 기준)')).toBeVisible();
  await expect(sinsal).not.toContainText(EVIDENCE);
  const overflow = await horizontalOverflow(page);
  expect(overflow.page).toBeLessThanOrEqual(0);
  await sinsal.screenshot({
    path: 'test-results/saju-sinsal-group2-360.png',
    animations: 'disabled',
  });
});

test('오행 분포: 전문가 모드에서 천간·지지 ↔ 지장간 포함 전환, 본기 위주 (T2.4)', async ({
  page,
}) => {
  await openResult(page);
  await switchMode(page, '전문가 모드');
  const figure = page.locator('figure[data-element-view]');
  const toggle = figure.getByRole('group', { name: '오행 분포 보기' });
  await expect(figure).toHaveAttribute('data-element-view', 'surface');
  await expect(figure.getByText('천간·지지 8글자 기준, 지장간 제외')).toBeVisible();
  await toggle.getByRole('button', { name: '지장간 포함' }).click();
  await expect(toggle.getByRole('button', { name: '지장간 포함' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(figure.getByText('천간·지지 8글자 + 지장간 여기·중기 8개, 본기 위주')).toBeVisible();
  await expect(
    figure.getByRole('listitem', { name: '목(木) 천간·지지 0글자, 지장간 여기·중기 2개' }),
  ).toBeVisible();
  await expect(figure).not.toContainText(EVIDENCE);
  const overflow = await horizontalOverflow(page);
  expect(overflow.page).toBeLessThanOrEqual(0);
  await figure.screenshot({
    path: 'test-results/saju-elements-hidden-360.png',
    animations: 'disabled',
  });
});

test("출생 시각 '대략': 경계 판정 폭 10분으로 다른 사주를 함께 보여 준다 (T2.5)", async ({
  page,
}) => {
  // 서울 종로 15:40 → 진태양시 15:07:56: 申시 경계에서 7.93분 뒤 (기본 3분 밖, 대략 10분 안)
  const entry = { ...SAMPLE_ENTRY, time: '15:40' };
  await openResult(page, entry);
  await expect(page.getByRole('heading', { name: /사주가 달라질 수/ })).toHaveCount(0);
  await openResult(page, { ...entry, approximate: true });
  await expect(page.getByRole('heading', { name: /사주가 달라질 수/ })).toBeVisible();
  await expect(page.getByText(/오후 3시 32분에 바뀌는데, 그보다 8분 뒤에/)).toBeVisible();
  await switchMode(page, '전문가 모드');
  await expect(
    page.getByText('입력한 시각이 대략(±10분)이라 시주가 달라질 수 있습니다.', { exact: false }),
  ).toBeVisible();
  await expect(page.getByText(/시각을 대략\(±10분\)으로 넣어/)).toBeVisible();
  const overflow = await horizontalOverflow(page);
  expect(overflow.page).toBeLessThanOrEqual(0);
});

test('전문가 설정: 쉬운 모드는 숨기고, 바꾸면 다시 계산하고, 계산 설정만 기억한다 (T2.6)', async ({
  page,
}) => {
  // 서울 종로 15:20 → 진태양시 14:47: 未시(癸未). 진태양시를 끄면 申시(甲申)
  const entry = { ...SAMPLE_ENTRY, time: '15:20' };
  await openResult(page, entry);
  // 기본 설정이면 쉬운 모드에는 아무 말도 없다 (T20.1)
  const applied = page.locator('[data-settings-differ]');
  await expect(applied).toHaveCount(0);
  await expect(page.getByRole('region', { name: '계산 설정' })).toHaveCount(0);
  await expect.poll(() => chartPillars(page)).toEqual(['癸未', '庚辰', '辛巳', '庚午']);
  await switchMode(page, '전문가 모드');
  const panel = page.getByRole('region', { name: '계산 설정' });
  await panel.getByRole('radiogroup', { name: '진태양시' }).getByText('보정 안 함').click();
  await expect.poll(() => chartPillars(page)).toEqual(['甲申', '庚辰', '辛巳', '庚午']);
  await expect(applied).toHaveAttribute('data-settings-differ', 'true');
  await expect(applied).toContainText('진태양시 보정 안 함');
  await panel.getByRole('radiogroup', { name: '학파 프로파일' }).getByText('사령파').click();
  await expect(applied).toContainText(
    '계산 기준: 사령파 (연해자평 계열) · 자시 정자시 · 진태양시 경도 보정',
  );
  await expect.poll(() => chartPillars(page)).toEqual(['癸未', '庚辰', '辛巳', '庚午']);
  // 학파의 설명은 보이고, 책 이름이 든 문장은 숨긴다 (T17.1)
  await expect(panel.getByText(/그달 어느 지장간의 기간인지/)).toBeVisible();
  await expect(panel).not.toContainText(/[『「]|월률분야지도|자문 전/u);
  const overflow = await horizontalOverflow(page);
  expect(overflow.page).toBeLessThanOrEqual(0);
  await screenshot(page, 'saju-settings-expert-360');
  // 새로 열어도 계산 설정은 남고(사주 정보는 다시 넣는다), 쉬운 모드에서도 다름을 알린다
  await switchMode(page, '쉬운 모드');
  await openResult(page, entry);
  await expect(applied).toHaveText(
    '사주를 보는 법을 기본과 다르게 골라 두었어요. 전문가 모드에서 바꿀 수 있어요.',
  );
  await switchMode(page, '전문가 모드');
  await panel.getByRole('button', { name: '기본값으로' }).click();
  await expect(applied).toHaveAttribute('data-settings-differ', 'false');
  await expect(panel.getByRole('button', { name: '기본값으로' })).toBeDisabled();
});

test('관계 풀이의 배우자 별: 기본 켬이면 여명 관성 카드가 나오고, 계산 설정에서 끄면 일지 카드만 남는다 (T8.4)', async ({
  page,
}) => {
  await refineDisabled(page);
  // 1986-07-04 18:00 여 종로: 丙寅 甲午 己酉 癸酉. 관성 甲이 투출하고 寅에 뿌리를 둔다
  await openResult(page, { ...SAMPLE_ENTRY, year: '1986', month: '7', day: '4', time: '18:00' });
  await switchMode(page, '전문가 모드');
  const section = page.getByRole('region', { name: '주제별 풀이' });
  // 근거를 숨겨 카드 ID가 안 보이므로(T17.1) 관계 주제의 글로 견준다
  const reading = section.locator('article[data-topic="relationship"]');
  await expect(reading).toContainText('배우자를 나타내는 기운');
  const withStar = await reading.innerText();
  const panel = page.getByRole('region', { name: '계산 설정' });
  await panel.getByRole('radiogroup', { name: '관계 풀이의 배우자 별' }).getByText('끔').click();
  await expect(reading).not.toContainText('배우자를 나타내는 기운');
  await expect(reading).toContainText('배우자 자리(일지)');
  await expect(page.locator('[data-settings-differ]')).toHaveAttribute(
    'data-settings-differ',
    'true',
  );
  await panel.getByRole('button', { name: '기본값으로' }).click();
  await expect.poll(() => reading.innerText()).toBe(withStar);
});

/** 1985-02-03 12:00 서울 종로구: 중화(경계)이고 戊癸 화기라 억부 용신을 보류하는 명조 */
const BOUNDARY_HELD: BirthEntry = {
  ...SAMPLE_ENTRY,
  year: '1985',
  month: '2',
  day: '3',
  time: '12:00',
};

/** 화면의 표 가운데 가장 오른쪽 끝(px) */
async function widestTableRight(page: Page) {
  return page.evaluate(() =>
    Math.max(
      ...Array.from(document.querySelectorAll('table'), (table) =>
        Math.ceil(table.getBoundingClientRect().right),
      ),
    ),
  );
}

test('나에게 맞는 기운 (쉬운 모드): 내 힘과 도움이 되는·조심할 기운, 용어·근거·표는 없음 (T17.1, T20.1)', async ({
  page,
}) => {
  await openResult(page);
  const section = page.getByRole('region', { name: '나에게 맞는 기운' });
  await expect(section.locator('[data-guide]')).toContainText('내 힘이 센지 약한지');
  await expect(section.locator('[data-yongsin-row]')).toHaveText([
    /^내 힘강한 편/,
    /^도움이 되는 기운불, 나무/,
    /^조심할 기운물, 쇠/,
  ]);
  await expect(section).toContainText('해 볼 일');
  await expect(section).not.toContainText(/신강|억부|조후|희신|기신|돕는 힘/);
  await expect(section).not.toContainText(EVIDENCE);
  await expect(section.getByRole('table')).toHaveCount(0);
  await expect(section.getByRole('heading', { name: /격국/ })).toHaveCount(0);
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await screenshot(page, 'saju-yongsin-easy-360');
  await section.screenshot({
    path: 'test-results/saju-yongsin-easy-360-section.png',
    animations: 'disabled',
  });
});

test('강약·용신 전문가 모드: 득령·득지·득세 기여, 격국, 프로파일 비교, 360px 넘침 없음 (T3.9)', async ({
  page,
}) => {
  await openResult(page);
  await switchMode(page, '전문가 모드');
  const section = page.getByRole('region', { name: '강약과 용신' });
  const contributions = section.getByRole('table', { name: '강약 기여' });
  await expect(contributions.locator('tbody tr').first().locator('td')).toHaveText([
    '연간',
    '庚 비겁',
    '득세',
    '1',
  ]);
  await expect(section.getByRole('heading', { name: '격국', exact: true })).toBeVisible();
  await expect(section.getByText(/^건록격\(월겁격\) · /)).toBeVisible();
  const profiles = section.getByRole('table', { name: '학파 프로파일 비교' });
  await expect(profiles.getByRole('columnheader')).toHaveText([
    '항목',
    '기본 프로파일',
    '사령파 (연해자평 계열)',
  ]);
  await expect(profiles.locator('tr[data-differs="true"] td').first()).toHaveText('억부 용신 ≠');
  await expect(section.locator('[data-yongsin-summary]')).toContainText(
    /^일간 庚 금\(金\)은 신강한 편입니다 \(돕는 힘 61%\)\. 억부로 보면 화\(火\)가 용신/,
  );
  await expect(section).not.toContainText(EVIDENCE);
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  expect(await widestTableRight(page)).toBeLessThanOrEqual(MOBILE.width);
  await screenshot(page, 'saju-yongsin-expert-360');
  await section.screenshot({
    path: 'test-results/saju-yongsin-expert-360-section.png',
    animations: 'disabled',
  });
});

test('경계·판단 보류: 쉬운 모드는 정하기 어렵다고만, 전문가 모드는 경계·보류 이유·잠정 용신 (FR-STR-03, FR-YS-05, T9.1)', async ({
  page,
}) => {
  await openResult(page, BOUNDARY_HELD);
  expect(await chartPillars(page)).toEqual(['戊午', '癸酉', '丁丑', '甲子']);
  const easy = page.getByRole('region', { name: '나에게 맞는 기운' });
  await expect(easy.locator('[data-yongsin-row="good"]')).toContainText('쇠 (참고)');
  await expect(easy.locator('[data-yongsin-row="care"]')).toHaveCount(0);
  await expect(easy.locator('[data-yongsin-status]')).toHaveCount(0);
  // 운의 흐름: 억부를 보류했으니 운의 역할도 보류라고 한 번 알린다 (T4.9)
  const luck = page.getByRole('region', { name: '운의 흐름' });
  await expect(luck.locator('[data-luck-role-held]')).toBeVisible();
  await switchMode(page, '전문가 모드');
  const section = page.getByRole('region', { name: '강약과 용신' });
  await expect(section.locator('[data-yongsin-status]')).toHaveText([
    '경계',
    '판단 보류',
    '잠정 용신',
  ]);
  await expect(section.getByText(/본다면 금\(金\)이 잠정 용신입니다/)).toBeVisible();
  await expect(
    section.getByText(/화기 戊癸化火 같은 특수 구조로 보여, 억부 용신은 판단을 보류합니다/),
  ).toBeVisible();
  await expect(luck.getByText(/역할 보류/).first()).toBeVisible();
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await screenshot(page, 'saju-yongsin-held-360');
  await section.screenshot({
    path: 'test-results/saju-yongsin-held-360-section.png',
    animations: 'disabled',
  });
});

/** 운 화면은 '지금'에 따라 지금 대운·올해 세운이 바뀌므로 시계를 고정한다 */
const LUCK_NOW = new Date('2026-12-25T12:00:00+09:00');

test('운의 흐름 쉬운 모드: 10년마다의 하늘 열 칸, 지금의 10년, 올해·내년의 하늘, 연도 고르기 (T4.8, T20.1)', async ({
  page,
}) => {
  await page.clock.setFixedTime(LUCK_NOW);
  await openResult(page);
  const section = page.getByRole('region', { name: '운의 흐름' });
  await expect(section.locator('[data-guide]').first()).toContainText('그 안의 날씨예요');
  await expect(section.locator('[data-daeun-summary]')).toHaveCount(0);
  const grid = section.getByRole('list', { name: '10년 운' });
  await expect(grid.getByRole('listitem')).toHaveCount(10);
  await expect(grid.locator('[aria-current="true"]')).toContainText('33세~맑고 잔잔지금');
  await expect(section.locator('article[data-seun-year]')).toHaveCount(2);
  await expect(section.locator('article[data-seun-year="2026"]')).toContainText('맑음');
  await expect(section.locator('article[data-seun-year="2027"]')).toContainText('맑고 잔잔');
  // 쉬운 모드는 계산 방식·관계 줄·월운을 숨긴다
  await expect(section.getByRole('list', { name: '대운 계산 방식' })).toHaveCount(0);
  await expect(section.getByRole('list', { name: '운과 원국의 관계' })).toHaveCount(0);
  await expect(section.getByText(/월운 보기$/)).toHaveCount(0);
  await section.getByLabel('보고 싶은 해').selectOption('2030');
  await expect(section.locator('article[data-seun-year]')).toHaveText([/^2030년/, /^2031년/]);
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await section.screenshot({
    path: 'test-results/saju-luck-easy-360-section.png',
    animations: 'disabled',
  });
});

test('운의 흐름 전문가 모드: 대운 계산 방식, 원국과의 관계 줄, 세운↔대운, 월운 12개, 360px 넘침 없음 (T4.8)', async ({
  page,
}) => {
  await page.clock.setFixedTime(LUCK_NOW);
  await openResult(page);
  await switchMode(page, '전문가 모드');
  const section = page.getByRole('region', { name: '운의 흐름' });
  await expect(section.locator('[data-daeun-summary]')).toContainText(
    /^대운은 만 3세\(1993년 7월\)부터 10년마다 바뀝니다\(역행\)\. 지금은 丁丑 대운/,
  );
  const method = section.getByRole('list', { name: '대운 계산 방식' });
  await expect(method.getByRole('listitem')).toHaveCount(6);
  await expect(method.getByText(/^순역: 연간 庚\(양\) · 여자 → 역행/)).toBeVisible();
  await expect(method.getByText('출생부터 절입까지: 9일 10시간 55분')).toBeVisible();
  await expect(section.getByRole('list', { name: '운과 원국의 관계' }).first()).toContainText(
    '운 丑 · 시지 未: 충',
  );
  const next = section.locator('article[data-seun-year="2027"]');
  await expect(next.getByRole('list', { name: '세운과 대운의 관계' })).toContainText(
    '대운 丁丑 · 세운 丁未: 충',
  );
  // 이 명조는 신강이라 세운·대운 충을 경계로 읽지 않는 카드이고 보완 문장도 없다 (T8.5, 「岁运」 任氏)
  await expect(next.locator('[data-luck-lines]')).toContainText(
    '내 기운이 강해 부딪힘을 견디기 쉬운',
  );
  await expect(next).not.toContainText('조심할 부분');
  await expect(section).not.toContainText(EVIDENCE);
  await section.getByText('2026년 월운 보기').click();
  await expect(
    section.getByRole('list', { name: '2026년 월운' }).getByRole('listitem'),
  ).toHaveCount(12);
  // 약점 카드는 보완 방향을 함께 보여 준다 (FR-INT-06, T5.2): 2030 庚戌은 한신 일지 충
  await section.getByLabel('보고 싶은 해').selectOption('2030');
  await expect(section.locator('article[data-seun-year="2030"] [data-luck-lines]')).toContainText(
    '변화의 방향을 차분히 살펴보면 좋아요.',
  );
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await screenshot(page, 'saju-luck-expert-360');
  await section.screenshot({
    path: 'test-results/saju-luck-expert-360-section.png',
    animations: 'disabled',
  });
});

test('입력값을 서버로 보내지 않는다: AI 다듬기 요청 본문에도 생년월일시·출생지가 없다 (NFR-PRIV-02·03)', async ({
  page,
}) => {
  const requests: Request[] = [];
  page.on('request', (request) => requests.push(request));
  // 실제 Claude는 부르지 않는다 (서버도 e2e에서는 꺼 둔다)
  await page.route(`**${REFINE_PATH}`, (route) =>
    route.fulfill({ status: 503, json: { ok: false, reason: 'disabled' } }),
  );
  const refine = REFINE_ON
    ? page.waitForRequest((request) => request.url().endsWith(REFINE_PATH))
    : null;
  await openResult(page);
  const body = (await refine)?.postData() ?? null;
  await switchMode(page, '전문가 모드');
  await switchMode(page, '쉬운 모드');
  const leaked = requests.filter((request) => {
    const text = [request.url(), request.postData() ?? '', JSON.stringify(request.headers())].join(
      ' ',
    );
    return LEAK_PATTERN.test(text) || LEAK_PATTERN.test(safeDecode(text));
  });
  test.info().annotations.push({ type: '요청 수', description: String(requests.length) });
  // 브라우저 저장소에는 화면 모드·계산 설정만 있다 (T2.6)
  const stored = await page.evaluate(() =>
    JSON.stringify(Object.keys(localStorage).map((key) => [key, localStorage.getItem(key)])),
  );
  expect(stored).not.toMatch(LEAK_PATTERN);
  expect(leaked.map((request) => request.url())).toEqual([]);
  // GET 말고는 AI 다듬기 POST 하나뿐이고, 그 본문은 주제·문장·카드 ID만 담는다 (T5.7). 껐으면 하나도 없다 (T20.3)
  expect(
    requests
      .filter((request) => request.method() !== 'GET')
      .map((request) => `${request.method()} ${new URL(request.url()).pathname}`),
  ).toEqual(REFINE_ON ? [`POST ${REFINE_PATH}`] : []);
  if (body === null) return;
  expect(body).not.toMatch(LEAK_PATTERN);
  expect([...jsonKeys(JSON.parse(body))].sort()).toEqual([
    'cardIds',
    'sentences',
    'text',
    'topic',
    'topics',
  ]);
});

/** AI 다듬기 응답을 흉내 낸다: 첫 주제만 다듬은 글, 나머지는 검사 실패(null) */
async function fulfillFirstTopic(route: Route) {
  const request = JSON.parse(route.request().postData() ?? '{}') as {
    topics: { sentences: { cardIds: string[] }[] }[];
  };
  const topics = request.topics.map((topic, index) =>
    index === 0
      ? [{ text: REFINED_TEXT, cardIds: [...new Set(topic.sentences.flatMap((s) => s.cardIds))] }]
      : null,
  );
  await route.fulfill({ json: { ok: true, topics } });
}

test('AI 다듬기: 통과한 주제만 다듬은 글, 나머지와 장애 때는 규칙 원문 (FR-INT-04·05)', async ({
  page,
}) => {
  test.skip(!REFINE_ON, 'AI 다듬기를 꺼 두었다 (T20.3)');
  await page.route(`**${REFINE_PATH}`, fulfillFirstTopic);
  await openResult(page);
  const section = page.getByRole('region', { name: '주제별 풀이' });
  const first = section.locator('article[data-topic]').first();
  await expect(first).toHaveAttribute('data-source', 'ai');
  await expect(first).toContainText(REFINED_TEXT);
  const rest = section.locator('article[data-source="rule"]');
  expect(await rest.count()).toBeGreaterThan(0);
  await expect(rest.first().locator('p').first()).not.toBeEmpty();
  // 전문가 모드는 규칙 원문만 보이고 다시 부르지 않는다
  await switchMode(page, '전문가 모드');
  await expect(section.locator('article[data-source="ai"]')).toHaveCount(0);
});

test('AI 다듬기 장애(월 한도 초과)면 모든 주제가 규칙 원문이다 (FR-INT-05)', async ({ page }) => {
  test.skip(!REFINE_ON, 'AI 다듬기를 꺼 두었다 (T20.3)');
  await page.route(`**${REFINE_PATH}`, (route) =>
    route.fulfill({ status: 503, json: { ok: false, reason: 'spend-limit' } }),
  );
  const refine = page.waitForResponse((response) => response.url().endsWith(REFINE_PATH));
  await openResult(page);
  await refine;
  const section = page.getByRole('region', { name: '주제별 풀이' });
  await expect(section.locator('article').first()).toBeVisible();
  await expect(section.locator('article[data-source="ai"]')).toHaveCount(0);
  expect(await section.locator('article[data-source="rule"]').count()).toBeGreaterThan(0);
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
});

/** AI 다듬기를 꺼진 것으로 흉내 낸다 (규칙 원문만) */
async function refineDisabled(page: Page) {
  await page.route(`**${REFINE_PATH}`, (route) =>
    route.fulfill({ status: 503, json: { ok: false, reason: 'disabled' } }),
  );
}

test('주제별 풀이 쉬운 모드: 오늘·이번 달의 운과 여섯 주제, 12월에는 다음 해의 운, 낱말 풀이와 근거 표기는 없음, 360px 넘침 없음 (T5.8, T17.1)', async ({
  page,
}) => {
  await page.clock.setFixedTime(LUCK_NOW);
  await refineDisabled(page);
  await openResult(page);
  const section = page.getByRole('region', { name: '주제별 풀이' });
  const articles = section.getByRole('article');
  await expect(articles.getByRole('heading')).toHaveText([
    '오늘의 운',
    '이번 달의 운',
    '성격',
    '적성·직업',
    '재물',
    '관계',
    '건강 관리',
    '올해 운 (2026년)',
    '2027년 운',
  ]);
  // 어려운 낱말이 없으니 낱말 풀이도 없고, 보는 법이 여럿이라는 말은 끝에 한 번만 한다 (T20.1)
  await expect(section.locator('details')).toHaveCount(0);
  await expect(section.locator('[data-school-note]')).toHaveCount(1);
  await expect(section).not.toContainText(EVIDENCE);
  // 재물·관계·건강 관리·올해 운에는 어느 사주에나 기본 풀이와 해 볼 일이 있어 빈 주제가 없다 (T17.5)
  await expect(section.locator('article[data-empty]')).toHaveCount(0);
  for (const topic of ['wealth', 'relationship', 'health', 'year']) {
    const article = section.locator(`article[data-topic="${topic}"]`).first();
    await expect(article.locator('[data-headline]')).not.toBeEmpty();
    await expect(article).toContainText('해 볼 일');
  }
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await section.screenshot({
    path: 'test-results/saju-interpretation-easy-360-section.png',
    animations: 'disabled',
  });
});

test('주제별 풀이 전문가 모드: 같은 주제를 역학 낱말로 풀고 근거 표기는 없으며, 면책 문구가 두 모드 모두 하단에 있다 (PRD 7.4, T17.1, T20.1)', async ({
  page,
}) => {
  await refineDisabled(page);
  await openResult(page);
  const footer = page.getByRole('contentinfo');
  await expect(footer).toContainText('과학적으로 검증된 예측이 아닙니다');
  const section = page.getByRole('region', { name: '주제별 풀이' });
  const personality = section.locator('article[data-topic="personality"]');
  await expect(personality).toContainText('쇠의 기운을 타고났어요');
  const topics = await section.locator('article').count();
  await switchMode(page, '전문가 모드');
  await expect(section.locator('article')).toHaveCount(topics);
  await expect(personality).toContainText('태어난 날의 글자(일간)가 금(金)이에요');
  await expect(section).not.toContainText(EVIDENCE);
  await expect(footer).toContainText('전문가와 상담하세요');
  expect((await horizontalOverflow(page)).page).toBeLessThanOrEqual(0);
  await section.screenshot({
    path: 'test-results/saju-interpretation-expert-360-section.png',
    animations: 'disabled',
  });
});
