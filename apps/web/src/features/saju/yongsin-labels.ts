import type {
  GyeokgukOutcome,
  JohuPresence,
  SpecialStructure,
  StrengthFactor,
  StrengthCombinationKind,
  StrengthRootKind,
} from '@yeoksul/engine';
import type {
  FollowGyeokguk,
  GyeokgukSelectionStep,
  MonthHalf,
  RegularGyeokguk,
  StrengthLevel,
  StrengthMonthBasis,
  TenGodGroup,
  YongsinRole,
} from '@yeoksul/knowledge';

/** 강약 단계 (balanced는 단정하지 않는 '경계', FR-STR-03) */
export const STRENGTH_LEVEL_LABELS: Readonly<Record<StrengthLevel, string>> = {
  strong: '신강',
  weak: '신약',
  balanced: '중화에 가까움(경계)',
};

/** 십신 묶음 */
export const TEN_GOD_GROUP_LABELS: Readonly<Record<TenGodGroup, string>> = {
  bigeop: '비겁',
  siksang: '식상',
  jaeseong: '재성',
  gwanseong: '관성',
  inseong: '인성',
};

/** 용신 계열 역할 */
export const YONGSIN_ROLE_LABELS: Readonly<Record<YongsinRole, string>> = {
  yongsin: '용신',
  huisin: '희신',
  gisin: '기신',
  gusin: '구신',
  hansin: '한신',
};

/** 강약 요소 */
export const STRENGTH_FACTOR_LABELS: Readonly<Record<StrengthFactor, string>> = {
  deukryeong: '득령',
  deukji: '득지',
  deukse: '득세',
};

/** 뿌리 종류 */
export const STRENGTH_ROOT_LABELS: ReadonlyMap<StrengthRootKind, string> = new Map([
  ['rokwang', '녹왕 뿌리'],
  ['jangsaeng', '장생 뿌리'],
  ['yeogi-myogo', '여기·묘고 뿌리'],
]);

/** 강약 셈에서 지지를 화신 오행으로 바꾼 합 (T8.3 settings.strength.combinations) */
export const STRENGTH_COMBINATION_LABELS: Readonly<Record<StrengthCombinationKind, string>> = {
  'three-combination': '삼합',
  'directional-combination': '방합',
  'half-combination': '반합',
};

/** 득령 기준 (학파 프로파일 settings.strength.monthBasis) */
export const MONTH_BASIS_LABELS: Readonly<Record<StrengthMonthBasis, string>> = {
  main: '월지 본기',
  saryeong: '사령',
};

/** 그달 중기 앞/뒤 */
export const MONTH_HALF_LABELS: Readonly<Record<MonthHalf, string>> = {
  early: '중기 전 (앞 보름)',
  late: '중기 뒤 (뒤 보름)',
};

/** 역할 오행의 원국 자리. 보이는 글자에 있으면 덧붙이지 않는다 (T18.3) */
export const ELEMENT_PLACE_LABELS = {
  letter: null,
  hidden: '지장간에만 있음',
  'day-master': '일간뿐',
  absent: '원국에 없음',
} as const;

/** 조후 천간의 원국 자리 */
export const JOHU_PRESENCE_LABELS: Readonly<Record<JohuPresence, string>> = {
  stem: '천간에 있음',
  hidden: '지장간에만 있음',
  absent: '원국에 없음',
};

/** 정격 이름 */
export const GYEOKGUK_LABELS: Readonly<Record<RegularGyeokguk, string>> = {
  siksin: '식신격',
  sanggwan: '상관격',
  pyeonjae: '편재격',
  jeongjae: '정재격',
  pyeongwan: '편관격(칠살격)',
  jeonggwan: '정관격',
  pyeonin: '편인격',
  jeongin: '정인격',
  geollok: '건록격(월겁격)',
  yangin: '양인격',
};

/** 격의 성패 */
export const GYEOKGUK_OUTCOME_LABELS: Readonly<Record<GyeokgukOutcome, string>> = {
  formed: '성격',
  broken: '패격',
  rescued: '패격이나 구응이 있음',
  undetermined: '성패를 가릴 조건이 없음',
};

/** 취격 단계 */
export const GYEOKGUK_STEP_LABELS: ReadonlyMap<GyeokgukSelectionStep, string> = new Map([
  ['combination', '삼합 회국'],
  ['rok', '건록'],
  ['yangin', '양인'],
  ['wolgeop', '월겁'],
  ['revealed-main', '본기 투간'],
  ['revealed-other', '중기·여기 투간'],
  ['unrevealed-main', '본기 (투간 없음)'],
  ['saryeong', '사령'],
]);

/** 종격 이름 */
const FOLLOW_LABELS: Readonly<Record<FollowGyeokguk, string>> = {
  jongwang: '종왕격',
  jonggang: '종강격',
  jonga: '종아격',
  jongjae: '종재격',
  jongsal: '종살격',
  jongse: '종세격',
};

/** 특수 구조 이름 (예: 종재격, 전왕 曲直, 화기 甲己化土) */
export function specialStructureLabel(structure: SpecialStructure): string {
  const { kind, rule } = structure;
  if (kind.startsWith('jeonwang.')) return `전왕 ${rule.name}`;
  if (kind.startsWith('hwagi.')) return `화기 ${rule.name}`;
  return FOLLOW_LABELS[kind as FollowGyeokguk];
}
