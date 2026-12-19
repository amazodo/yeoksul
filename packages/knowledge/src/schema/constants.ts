/**
 * 지식 데이터의 기호 어휘와 형식 상수.
 * Zod를 쓰지 않으므로 엔진·웹(브라우저)에서 그대로 가져다 써도 번들에 Zod가 들어가지 않는다.
 */

/** 테이블 변형을 지정하지 않았을 때의 이름 */
export const DEFAULT_VARIANT = 'default';

/** 천간 10개 (순서대로) — 출처: CM-D01, 음양·오행은 heavenly-stems 테이블 */
export const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'] as const;

/** 지지 12개 (순서대로) — 출처: CM-D02, 속성은 earthly-branches 테이블 */
export const BRANCHES = [
  '子',
  '丑',
  '寅',
  '卯',
  '辰',
  '巳',
  '午',
  '未',
  '申',
  '酉',
  '戌',
  '亥',
] as const;

/** 오행 5개 (상생 순서: 목→화→토→금→수) — 출처: CM-D04, CM-D06 */
export const FIVE_ELEMENTS = ['wood', 'fire', 'earth', 'metal', 'water'] as const;

/** 음양 */
export const YIN_YANG = ['yang', 'yin'] as const;

/** 절기 종류: 절(節, 달의 시작) / 중기(中氣) — 출처: CM-D05 */
export const SOLAR_TERM_KINDS = ['jeol', 'junggi'] as const;

/** 십신 10종 ID — 출처: SJ-P36 p.26~27, CM-D07. 속성은 ten-gods 테이블 */
export const TEN_GODS = [
  'bigyeon',
  'geopjae',
  'siksin',
  'sanggwan',
  'pyeonjae',
  'jeongjae',
  'pyeongwan',
  'jeonggwan',
  'pyeonin',
  'jeongin',
] as const;

/** 십신 묶음: 비겁 / 식상 / 재성 / 관성 / 인성 — 출처: CM-D07 */
export const TEN_GOD_GROUPS = ['bigeop', 'siksang', 'jaeseong', 'gwanseong', 'inseong'] as const;

/**
 * 일간 기준 오행 관계 — 출처: CM-D07 「십성의 분류」 (동일·가생·가극·피극·피생)
 * same: 같은 오행 / iGenerate: 일간이 생함 / iControl: 일간이 극함 /
 * controlsMe: 일간을 극함 / generatesMe: 일간을 생함
 */
export const ELEMENT_RELATIONS = [
  'same',
  'iGenerate',
  'iControl',
  'controlsMe',
  'generatesMe',
] as const;

/** 지장간 역할: 여기 / 중기 / 정기(본기) — 출처: SJ-P17 p.272 */
export const HIDDEN_STEM_ROLES = ['yeogi', 'junggi', 'jeonggi'] as const;

/**
 * 지장간 테이블 변형 (Q4 결정)
 * modern-common: 현대 보편표 (기본, SJ-P18 <표Ⅱ-1>)
 * yeonhae-japyeong: 『연해자평』 월률분야지도 (대안, SJ-P17 표4)
 */
export const HIDDEN_STEMS_VARIANTS = ['modern-common', 'yeonhae-japyeong'] as const;

/** 지장간 기본 변형 (Q4) */
export const DEFAULT_HIDDEN_STEMS_VARIANT = 'modern-common';

export type Stem = (typeof STEMS)[number];
export type Branch = (typeof BRANCHES)[number];
export type FiveElement = (typeof FIVE_ELEMENTS)[number];
export type YinYang = (typeof YIN_YANG)[number];
export type SolarTermKind = (typeof SOLAR_TERM_KINDS)[number];
export type TenGod = (typeof TEN_GODS)[number];
export type TenGodGroup = (typeof TEN_GOD_GROUPS)[number];
export type ElementRelation = (typeof ELEMENT_RELATIONS)[number];
export type HiddenStemRole = (typeof HIDDEN_STEM_ROLES)[number];
export type HiddenStemsVariant = (typeof HIDDEN_STEMS_VARIANTS)[number];

/** 원 한 바퀴 각도 */
export const FULL_CIRCLE_DEGREES = 360;

/** 24절기 사이의 태양황경 간격 (360° ÷ 24) */
export const SOLAR_TERM_INTERVAL_DEGREES = 15;

/** 24절기 개수 */
export const SOLAR_TERM_COUNT = FULL_CIRCLE_DEGREES / SOLAR_TERM_INTERVAL_DEGREES;

/** 'HH:MM' 형식 시각 */
export const CLOCK_TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
