import { elementDistribution, type ElementTally, type FourPillars } from '@yeoksul/engine';
import type { FiveElement, HiddenStemElementMethod, HiddenStemsVariant } from '@yeoksul/knowledge';

import { elementLabel } from './labels';

/** 오행 분포 보기: 천간·지지만 / 지장간 포함 (FR-CHART-02, T2.4) */
export const ELEMENT_VIEWS = ['surface', 'hidden'] as const;

export type ElementView = (typeof ELEMENT_VIEWS)[number];

/** 보기 전환 버튼 이름 */
export const ELEMENT_VIEW_LABELS: Readonly<Record<ElementView, string>> = {
  surface: '천간·지지',
  hidden: '지장간 포함',
};

/** 일수 비율 표시 자릿수 */
const RATIO_DIGITS = 1;

/** 막대 한 줄: 진한 몫(main)과 옅은 몫(extra, 지장간 여기·중기) */
export interface ElementBar {
  readonly element: FiveElement;
  readonly label: string;
  readonly main: number;
  readonly extra: number;
  /** 오른쪽에 쓰는 수 */
  readonly text: string;
  /** 화면 낭독기용 설명 */
  readonly description: string;
}

/** 오행 분포 화면 값 */
export interface ElementViewModel {
  readonly bars: readonly ElementBar[];
  /** 막대 길이의 분모 (모든 몫의 합) */
  readonly total: number;
  /** 무엇을 셌는지 */
  readonly caption: string;
}

/** 보기를 정하는 값: 보기, 학파 프로파일의 지장간 방식과 지장간 표 */
export interface ElementViewOptions {
  readonly view: ElementView;
  readonly method: HiddenStemElementMethod;
  readonly variant: HiddenStemsVariant;
}

/** 지장간 포함 보기의 설명 (본기 위주 근거는 기본 학파 프로파일 sources와 같다) */
export const HIDDEN_VIEW_NOTES: Readonly<Record<HiddenStemElementMethod, string>> = {
  'main-first':
    '진한 막대는 천간·지지, 옅은 막대는 지지 속 천간(지장간) 가운데 여기·중기입니다. 본기는 지지와 오행이 같아 진한 막대에 이미 들어 있습니다.',
  'day-ratio': '지지 한 글자를 지장간이 맡는 날수의 비율로 나눠 셉니다.',
};

/** 본기 위주 방식의 근거 (전문가 모드에 표시) */
export const MAIN_FIRST_BASIS = '본지를 먼저 보고 지장간은 그다음에 본다 (『명리약언』)';

/** 본기 위주 근거 자료 ID */
export const MAIN_FIRST_SOURCE_IDS = ['DV-D31', 'SJ-P18'] as const;

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

/** 천간·지지 글자 수 막대 */
function surfaceBar(tally: ElementTally): ElementBar {
  const label = elementLabel(tally.element);
  const text = `${String(tally.surface)}글자`;
  return {
    element: tally.element,
    label,
    main: tally.surface,
    extra: 0,
    text,
    description: `${label} ${text}`,
  };
}

/** 본기 위주 막대: 천간·지지 수 + 여기·중기 수 */
function mainFirstBar(tally: ElementTally): ElementBar {
  const label = elementLabel(tally.element);
  const [main, extra] = [tally.surface, tally.hiddenExtra];
  const description = `${label} 천간·지지 ${String(main)}글자, 지장간 여기·중기 ${String(extra)}개`;
  return {
    element: tally.element,
    label,
    main,
    extra,
    text: `${String(main)} + ${String(extra)}`,
    description,
  };
}

/** 일수 비율 막대 */
function dayRatioBar(tally: ElementTally): ElementBar {
  const label = elementLabel(tally.element);
  const text = tally.dayWeighted.toFixed(RATIO_DIGITS);
  return {
    element: tally.element,
    label,
    main: tally.dayWeighted,
    extra: 0,
    text,
    description: `${label} ${text}`,
  };
}

/** 무엇을 셌는지 한 줄 */
function captionOf(options: ElementViewOptions, tallies: readonly ElementTally[]): string {
  const glyphs = sum(tallies.map((tally) => tally.surface));
  if (options.view === 'surface') return `천간·지지 ${String(glyphs)}글자 기준, 지장간 제외`;
  if (options.method === 'day-ratio')
    return `천간 1, 지지는 지장간 일수 비율로 나눔 (합 ${String(glyphs)})`;
  const extra = sum(tallies.map((tally) => tally.hiddenExtra));
  return `천간·지지 ${String(glyphs)}글자 + 지장간 여기·중기 ${String(extra)}개, 본기 위주`;
}

/** 지장간 포함 보기의 막대 만들기 (방식별) */
const HIDDEN_BARS: Readonly<Record<HiddenStemElementMethod, (tally: ElementTally) => ElementBar>> =
  {
    'main-first': mainFirstBar,
    'day-ratio': dayRatioBar,
  };

/** 오행 분포 화면 값 (FR-CHART-02). 지장간 포함 보기는 학파 프로파일의 방식을 따른다 */
export function elementView(pillars: FourPillars, options: ElementViewOptions): ElementViewModel {
  const tallies = elementDistribution(pillars, options.variant);
  const toBar = options.view === 'surface' ? surfaceBar : HIDDEN_BARS[options.method];
  const bars = tallies.map(toBar);
  return {
    bars,
    total: sum(bars.map((bar) => bar.main + bar.extra)),
    caption: captionOf(options, tallies),
  };
}
