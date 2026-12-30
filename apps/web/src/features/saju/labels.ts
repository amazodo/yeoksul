import type { BoundaryKind, Ganji, InterpretationMode, PillarPosition } from '@yeoksul/engine';
import {
  getTableRows,
  type Branch,
  type FiveElement,
  type JasiRule,
  type Stem,
  type TrueSolarTimeMode,
  type YinYang,
} from '@yeoksul/knowledge';

/** 기둥 이름 (연주는 두음법칙에 따라 '연'으로 쓴다) */
export const PILLAR_LABELS: Readonly<Record<PillarPosition, string>> = {
  year: '연주',
  month: '월주',
  day: '일주',
  hour: '시주',
};

/** 원국표 열 순서: 전통대로 오른쪽부터 연·월·일·시, 화면 왼쪽부터는 시·일·월·연 */
export const CHART_COLUMN_ORDER: readonly PillarPosition[] = ['hour', 'day', 'month', 'year'];

/** 음양 이름 */
export const YIN_YANG_LABELS: Readonly<Record<YinYang, string>> = { yang: '양', yin: '음' };

/** 자시 규칙 이름 (FR-CAL-04) */
export const JASI_RULE_LABELS: Readonly<Record<JasiRule, string>> = {
  jeongJasi: '정자시',
  yaJasi: '야자시',
};

/** 진태양시 처리 이름 (FR-CAL-03) */
export const TRUE_SOLAR_TIME_LABELS: Readonly<Record<TrueSolarTimeMode, string>> = {
  longitude: '경도 보정',
  off: '보정 안 함',
};

/** 경계 종류 이름 (FR-CAL-11) */
export const BOUNDARY_LABELS: Readonly<Record<BoundaryKind, string>> = {
  'solar-term': '절입 경계',
  'hour-branch': '시진 경계',
  jasi: '일진 경계',
  'jasi-rule': '자시 규칙',
  'standard-time': '표준시 변경',
  'daylight-saving': '서머타임',
};

/** 오행 → '목(木)' (색만으로 구분하지 않고 글자를 함께 쓴다, NFR-WEB-06) */
const ELEMENT_LABELS = new Map(
  getTableRows('five-elements').map((row) => [row.element, `${row.korean}(${row.hanja})`]),
);

/** 오행 이름 (예: 목(木)) */
export function elementLabel(element: FiveElement): string {
  return ELEMENT_LABELS.get(element) ?? element;
}

/** 쉬운 모드의 오행 이름: 한자와 한자음 없이 (T20.1) */
const PLAIN_ELEMENT_NAMES: Readonly<Record<FiveElement, string>> = {
  wood: '나무',
  fire: '불',
  earth: '흙',
  metal: '쇠',
  water: '물',
};

/** 쉬운 모드의 오행 이름 (예: 나무) */
export function plainElementName(element: FiveElement): string {
  return PLAIN_ELEMENT_NAMES[element];
}

/** 모드에 맞는 다섯 기운의 이름: 쉬운 모드는 '나무', 전문가 모드는 '목(木)' (T20.2) */
export function elementNameIn(mode: InterpretationMode, element: FiveElement): string {
  return mode === 'expert' ? elementLabel(element) : plainElementName(element);
}

/** 절기 ID → '입하(立夏)' */
const SOLAR_TERM_LABELS = new Map(
  getTableRows('solar-terms').map((row) => [row.id, `${row.korean}(${row.hanja})`]),
);

/** 절기 이름 (예: 입하(立夏)). 표에 없으면 ID 그대로 */
export function solarTermLabel(id: string): string {
  return SOLAR_TERM_LABELS.get(id) ?? id;
}

/** 천간과 지지의 한글 이름 */
const GANJI_NAMES: ReadonlyMap<string, string> = new Map([
  ...getTableRows('heavenly-stems').map((row) => [row.stem, row.korean] as const),
  ...getTableRows('earthly-branches').map((row) => [row.branch, row.korean] as const),
]);

/** 천간 한 글자의 한글 이름 (예: 경) */
export function stemKorean(stem: Stem): string {
  return GANJI_NAMES.get(stem) ?? '';
}

/** 간지의 한글 이름 (예: 경진) */
export function ganjiKorean({ stem, branch }: Ganji): string {
  return `${GANJI_NAMES.get(stem) ?? ''}${GANJI_NAMES.get(branch) ?? ''}`;
}

/** 시지의 이름 (예: 자시) */
export function hourBranchLabel(branch: Branch): string {
  return `${GANJI_NAMES.get(branch) ?? ''}시`;
}

/** 쉬운 모드의 기둥 이름 (T18.9) */
export const EASY_PILLAR_LABELS: Readonly<Record<PillarPosition, string>> = {
  year: '해',
  month: '달',
  day: '날',
  hour: '시',
};

/** 기둥 목록 → 쉬운 모드의 '해·달의 글자' */
export function easyPillarListLabel(positions: readonly PillarPosition[]): string {
  return `${positions.map((position) => EASY_PILLAR_LABELS[position]).join('·')}의 글자`;
}

/** 기둥 목록 → '연주·월주' */
export function pillarListLabel(positions: readonly PillarPosition[]): string {
  return positions.map((position) => PILLAR_LABELS[position]).join('·');
}
