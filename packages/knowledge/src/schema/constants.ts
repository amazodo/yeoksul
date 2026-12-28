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

/** 일간 강약 (T3.3): 신강 / 신약 / 중화에 가까움(경계, 단정하지 않음 — FR-STR-03) */
export const STRENGTH_LEVELS = ['strong', 'weak', 'balanced'] as const;

/**
 * 격국 취격 단계 (T3.6, gyeokguk-selection): 출처 DV-D34 『子平真诠』.
 * combination 삼합 회국 / rok 건록 / yangin 양인 / wolgeop 음간 월겁 / revealed-main 본기 투간 /
 * revealed-other 중기·여기 투간 / unrevealed-main 투간 없음 → 본기 / saryeong 사령 천간
 */
export const GYEOKGUK_SELECTION_STEPS = [
  'combination',
  'rok',
  'yangin',
  'wolgeop',
  'revealed-main',
  'revealed-other',
  'unrevealed-main',
  'saryeong',
] as const;

/**
 * 특수 구조 판정 규칙 (T3.7, special-structures): 출처 DV-D33 『滴天髓阐微』.
 * follow-weak 종재·종살·종아·종세 / follow-child 종아 / follow-strong 종왕·종강 / jeonwang 일행득기 / hwagi 화기
 */
export const SPECIAL_STRUCTURE_RULES = [
  'follow-weak',
  'follow-child',
  'follow-strong',
  'jeonwang',
  'hwagi',
] as const;

/** 한 달의 보름: 절입부터 중기 전까지(early) / 중기부터 다음 절입 전까지(late) (T3.8 조후 칸 나누기) */
export const MONTH_HALVES = ['early', 'late'] as const;

/**
 * 억부 용신과 조후 용신의 관계 (T3.8, FR-YS-04).
 * same 조후 주용신과 같은 오행 / johu-auxiliary 조후 보조와 같은 오행 / conflict 조후 주용신이 억부의 기신·구신 /
 * johu-favorable 조후 주용신이 억부의 희신 / different 그 밖 / eokbu-held 특수 구조 보류 / eokbu-undecided 중화 보류
 */
export const YONGSIN_RELATIONS = [
  'same',
  'johu-auxiliary',
  'conflict',
  'johu-favorable',
  'different',
  'eokbu-held',
  'eokbu-undecided',
] as const;

/** 격의 성패 규칙 행 종류 (T3.6, gyeokguk-outcomes): 성격 / 패격 / 패격을 구하는 구응 */
export const GYEOKGUK_OUTCOME_KINDS = ['formed', 'broken', 'rescue'] as const;

/** 용신 계열 역할 (T3.4): 용신 / 희신 / 기신 / 구신 / 한신 — 출처: DV-D33 『滴天髓阐微』 「十一、闲神」 */
export const YONGSIN_ROLES = ['yongsin', 'huisin', 'gisin', 'gusin', 'hansin'] as const;

/** 용신의 많고 적음 (「闲神」 任氏曰 木有余·木不足): 모자람 / 남음. 역할 오행이 이것에 따라 바뀐다 */
export const YONGSIN_ABUNDANCES = ['deficient', 'abundant'] as const;

/**
 * 희신·기신 정의 변형 (yongsin-roles 표, T4.3)
 * hansin-example: 「闲神」 任氏의 用木 예시 문장 (木不足이면 기신 = 용신이 극하는 오행, 기본)
 * controls-yongsin: 기신 = 용신을 극하는 오행(「何知章」·일반 정의 破格损用), 구신 = 기신을 생하는 오행. 나쁜 두 오행은 예시와 같고 이름만 바뀐다
 */
export const YONGSIN_ROLES_VARIANTS = ['hansin-example', 'controls-yongsin'] as const;

/**
 * 억부 용신 규칙 변형 (eokbu-yongsin 표, T4.4): 신강일 때 식상 먼저 / 관살 먼저 (규칙표 2-⑥·⑦) /
 * rok-officer(T7.4부터 기본): 건록·양인 월령에 정관이 투출·통근하고 재성이나 인성이 있으며 월간이 식상이 아닐 때,
 * 또는 편관이 투출·통근하고 월간 밖 식상이 다스릴 때만 관살 먼저 (AI 자문 교차 검증 2026-12-25, T7.4 RV-005)
 */
export const EOKBU_YONGSIN_VARIANTS = ['output-first', 'officer-first', 'rok-officer'] as const;

/** 격국 취격 단계 변형 (gyeokguk-selection 표, T4.4): 회국 먼저 / 본기 투출이 회국보다 먼저 (규칙표 4-①, T7.4부터 기본) */
export const GYEOKGUK_SELECTION_VARIANTS = ['combination-first', 'main-first'] as const;

/** 억부 규칙·취격 단계의 기본 변형 (T4.4, T7.4 자문 전 기본값) */
export const DEFAULT_EOKBU_YONGSIN_VARIANT = 'rok-officer';
export const DEFAULT_GYEOKGUK_SELECTION_VARIANT = 'main-first';

/**
 * 강약 경계 보정 (T4.4, 규칙표 1-③): none / day-root: 돕는 몫 40~45%에 일지가 녹왕·장생 뿌리면 경계 /
 * day-year-root: 일지나 연지가 녹왕·장생 뿌리면 경계 (「伤官」 例6 日主坐长生·年支禄旺, AI 자문 교차 검증 2026-12-25)
 */
export const STRENGTH_BORDER_RULES = ['none', 'day-root', 'day-year-root'] as const;

/**
 * 강약 뿌리 (T8.3, RV-032): basic 같은 오행 본기·생지 중기·고지 여기·묘고만 뿌리 /
 * noon-earth 午 안의 己도 戊·己의 녹왕 뿌리로 본다 (『命理約言』 '午为己禄', 戊의 양인)
 */
export const STRENGTH_ROOT_RULES = ['basic', 'noon-earth'] as const;

/**
 * 강약 셈의 지지 합 (T8.3, RV-033): none 합을 보지 않음 / full 월지를 낀 온전한 삼합·방합은 세 지지를 화신 오행으로 센다
 * (『子平真诠』 「论用神变化」 因会合而变化者) / full-half 월지와 왕지가 든 반합도 冲이 없으면 화신 오행으로 센다 (측정용)
 */
export const STRENGTH_COMBINATION_RULES = ['none', 'full', 'full-half'] as const;

/** 경계(중화)일 때 억부 용신 (T4.4, 규칙표 2-⑩): hold 정하지 않음(기본) / leaning 기운 쪽 규칙으로 잠정 용신 */
export const BALANCED_YONGSIN_RULES = ['hold', 'leaning'] as const;

/**
 * 경계 식상격의 잠정 용신 (AI 자문 교차 검증 2026-12-25, balanced: leaning일 때만): keep 기운 쪽 규칙 그대로(기본) /
 * bigeop: 약 쪽이고 인성이 보이지 않으면 비겁 (「伤官」 无印绶，宜用比劫) / bigeop-wealth: 그다음 재성이 보이면 재성
 */
export const BORDER_OUTPUT_RULES = ['keep', 'bigeop', 'bigeop-wealth'] as const;

/** 억부 규칙 행의 경계 단계 (border 필드): bigeop은 bigeop·bigeop-wealth에서, wealth는 bigeop-wealth에서만 쓴다 */
export const BORDER_ROW_STEPS = ['bigeop', 'wealth'] as const;

/**
 * 종아 조건 (T4.4, 규칙표 5-②): ratio 돕는 몫 4할 이하 / wealth 돕는 몫 대신 재성이 있어야 한다 /
 * ratio-month 돕는 몫 4할 이하에 월령(득령 천간)이 식상이어야 한다 (T8.3 RV-039, 「顺局」 必要食伤在提纲).
 * 재성이 없으면 어느 쪽이든 종아로 보류하고 '재성이 없어 분명하지 않음'을 덧붙인다 (必要局中有财)
 */
export const FOLLOW_CHILD_RULES = ['ratio', 'wealth', 'ratio-month'] as const;

/** 종강·종왕 가르기 (T4.4, 규칙표 5-③): month 월지 본기가 인성이면 종강(기본) / ratio 인성이 비겁보다 세면 종강 */
export const FOLLOW_STRONG_RULES = ['month', 'ratio'] as const;

/** 화기 조건 (T4.4, 규칙표 5-⑤): season 신강하지 않음(기본) / strict 일간 무근·爭合 없음·화신을 극하는 글자 없음 */
export const HWAGI_RULES = ['season', 'strict'] as const;

/** 일행득기 조건 (T4.4): basic 극하는 오행이 없음 / no-wealth 재성이 투출하면 식상도 있어야 함 (T7.4 RV-011) */
export const JEONWANG_RULES = ['basic', 'no-wealth'] as const;

/**
 * 일행득기(전왕)의 용신 (T8.3, RV-037): hold 판단 보류 / output 식상이 투출하거나 지지 본기에 있으면 식상을 용신으로 낸다
 * (「形象」 独象喜行化地, 순세). 식상이 없으면 보류
 */
export const JEONWANG_YONGSIN_RULES = ['hold', 'output'] as const;

/**
 * 특수 구조로 보류한 사주 (T9.1): hold 용신을 내지 않음 / tentative 특수 구조가 아니라고 볼 때의 잠정 용신을 함께 냄.
 * 어느 쪽이든 판단은 보류이고, 운의 역할에는 쓰지 않는다
 */
export const HELD_YONGSIN_RULES = ['hold', 'tentative'] as const;

/** 희신·기신 정의 기본 변형 (T4.3, T7.4 자문 전 기본값: 기신은 용신을 극하는 오행) */
export const DEFAULT_YONGSIN_ROLES_VARIANT = 'controls-yongsin';

/**
 * 희신이 억부와 거꾸로 갈 때 — 신약인데 일간을 빼는 묶음(인성 용신의 관살), 신강인데 돕는 묶음(식상 용신의 비겁) (T4.3, Q3 규칙표 질문 5)
 * keep: 그대로 둔다 (기본) / next: 용신이 생하는 오행을 희신으로 넘긴다
 * month: 그 묶음이 월령(득령에 쓴 월지 천간)을 차지할 때만 넘긴다 (AI 자문 교차 검증 2026-12-25, 「何知章」 当令之忌神)
 */
export const DISEASE_HUISIN_RULES = ['keep', 'next', 'month'] as const;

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

/** 12운성 12단계 (순서대로) — 출처: SJ-P22 p.141, CM-D08. 속성은 twelve-stage-names 테이블 */
export const TWELVE_STAGES = [
  'jangsaeng',
  'mogyok',
  'gwandae',
  'geollok',
  'jewang',
  'soe',
  'byeong',
  'sa',
  'myo',
  'jeol',
  'tae',
  'yang',
] as const;

/** 12운성 진행 방향: 지지 순서대로(순행) / 거꾸로(역행) */
export const STAGE_DIRECTIONS = ['forward', 'backward'] as const;

/**
 * 12운성 테이블 변형 — 출처: SJ-P22 p.141~143
 * yin-reverse: 음생양사 + 화토동궁 (기본, 『연해자평』·자평학 다수설)
 * same-birth-death: 음양동생동사 + 화토동궁 (『정선명리약언』)
 * yin-reverse-water-earth: 음생양사 + 수토동궁 (고법 삼명학, 『천기대요』)
 */
export const TWELVE_STAGES_VARIANTS = [
  'yin-reverse',
  'same-birth-death',
  'yin-reverse-water-earth',
] as const;

/** 12운성 기본 변형 */
export const DEFAULT_TWELVE_STAGES_VARIANT = 'yin-reverse';

/** 방합(방국)의 방위 — 출처: SJ-P38 p.150 표5, CM-D09 「三會」 */
export const CARDINAL_DIRECTIONS = ['east', 'south', 'west', 'north'] as const;

/**
 * 지지 형의 묶음 — 출처: SJ-P38 p.154 표7, CM-D06 「論刑」
 * insasin: 寅巳申 삼형 / chuksulmi: 丑戌未 삼형 / jamyo: 子卯 상형 / jahyeong: 辰午酉亥 자형.
 * 묶음 이름(무은지형·시세지형 등)은 문헌마다 달라서 용어집에서 문헌별로 보여 준다.
 */
export const PUNISHMENT_GROUPS = ['insasin', 'chuksulmi', 'jamyo', 'jahyeong'] as const;

/**
 * 지지 파(破) 테이블 변형
 * modern-common: 6쌍 (기본, CM-D09)
 * sammyeong-tonghoe: 『삼명통회』 「破煞」 4쌍 — 합이 되는 寅亥·巳申을 뺀다 (DV-D29 卷三)
 */
export const BRANCH_DESTRUCTIONS_VARIANTS = ['modern-common', 'sammyeong-tonghoe'] as const;

/** 지지 파 기본 변형 */
export const DEFAULT_BRANCH_DESTRUCTIONS_VARIANT = 'modern-common';

/** 1군 신살 (Q6) — 용어집 항목 ID와 같다 */
export const SINSAL_IDS = [
  'cheoneul-gwiin',
  'yeokma',
  'dohwa',
  'hwagae',
  'yangin',
  'goegang',
  'baekho',
  'wonjin',
] as const;

/**
 * 신살 2군 ID (Q6, T2.3) — 전문가 모드 '전체 신살'에서만 보인다.
 * 12신살 가운데 1군에 없는 9종(년살은 도화와 같은 자리라 뺀다)과 그 밖의 9종.
 */
export const EXTENDED_SINSAL_IDS = [
  'geopsal',
  'jaesal',
  'cheonsal',
  'jisal',
  'wolsal',
  'mangsin',
  'jangseong',
  'banan',
  'yukhae',
  'cheondeok-gwiin',
  'woldeok-gwiin',
  'gojin',
  'gwasuk',
  'munchang-gwiin',
  'geumyeo',
  'gwimungwan',
  'eumchak-yangcha',
  'sibak-daepae',
] as const;

/** 신살 1군: 기본 표시 (Q6) */
export const PRIMARY_SINSAL_GROUP = 1;
/** 신살 2군: 전문가 모드 '전체 신살'에서만 (Q6, T2.3) */
export const EXTENDED_SINSAL_GROUP = 2;
/** 신살 군 */
export const SINSAL_GROUPS = [PRIMARY_SINSAL_GROUP, EXTENDED_SINSAL_GROUP] as const;

/** 12신살 열두 자리 (겁살 → 화개 순, sinsal-twelve-spirits의 열 이름). 년살은 도화와 같은 자리다 */
export const TWELVE_SPIRIT_POSITIONS = [
  'geopsal',
  'jaesal',
  'cheonsal',
  'jisal',
  'nyeonsal',
  'wolsal',
  'mangsin',
  'jangseong',
  'banan',
  'yeokma',
  'yukhae',
  'hwagae',
] as const;

/**
 * 신살 길흉 분류
 * auspicious: 길신 / inauspicious: 흉살 / mixed: 조건에 따라 길흉이 갈리거나 문헌끼리 분류가 다름 /
 * unclassified: 출처에서 길흉 분류를 확인하지 못함 (T2.3)
 */
export const SINSAL_NATURES = ['auspicious', 'inauspicious', 'mixed', 'unclassified'] as const;

/**
 * 신살마다 찾는 기준 자리
 * day-stem: 일간 / year-stem: 연간 / day-branch: 일지(삼합) / year-branch: 연지(삼합) /
 * day-pillar: 일주 / each-pillar: 네 기둥 각각 / month-branch: 월지(천덕·월덕, T2.3).
 * 학파 프로파일의 sinsal.basis가 day이면 신살의 basis를, year이면 alternateBasis를 쓴다.
 */
export const SINSAL_BASIS_POSITIONS = [
  'day-stem',
  'year-stem',
  'day-branch',
  'year-branch',
  'day-pillar',
  'each-pillar',
  'month-branch',
] as const;

/**
 * 양인 테이블 변형 — 출처: DV-D29 卷三 「論羊刃」
 * yang-stems: 양간만 (기본, 자평의 설 "陽干有刃 陰干無刃") / all-stems: 음간도 건록 다음 지지
 */
export const YANGIN_VARIANTS = ['yang-stems', 'all-stems'] as const;

/** 양인 기본 변형 */
export const DEFAULT_YANGIN_VARIANT = 'yang-stems';

/** 한글 첫소리 19개 (유니코드 한글 음절의 순서) */
export const INITIAL_SOUNDS = [
  'ㄱ',
  'ㄲ',
  'ㄴ',
  'ㄷ',
  'ㄸ',
  'ㄹ',
  'ㅁ',
  'ㅂ',
  'ㅃ',
  'ㅅ',
  'ㅆ',
  'ㅇ',
  'ㅈ',
  'ㅉ',
  'ㅊ',
  'ㅋ',
  'ㅌ',
  'ㅍ',
  'ㅎ',
] as const;

/** 첫소리의 갈래: 어금니·혀·입술·이·목구멍·반혀 — 출처: DV-D64 「制字解」 */
export const SOUND_CLASSES = ['molar', 'tongue', 'lip', 'tooth', 'throat', 'half-tongue'] as const;

/**
 * 첫소리 오행 배속 (initial-sound-elements 표, T11.1): haerye 『훈민정음 해례본』 / modern-naming 요즘 작명소.
 * ㅇㅎ(수↔토)과 ㅁㅂㅍ(토↔수)이 서로 반대다
 */
export const SOUND_ELEMENT_VARIANTS = ['haerye', 'modern-naming'] as const;

/** 첫소리 오행 기본 배속 (작명 계획서 N2, 사용자 확인 전) */
export const DEFAULT_SOUND_ELEMENT_VARIANT = 'haerye';

/** 팔괘 (선천 차례: 건 태 리 진 손 감 간 곤) — 이름과 줄은 trigrams 테이블 */
export const TRIGRAMS = ['qian', 'dui', 'li', 'zhen', 'xun', 'kan', 'gen', 'kun'] as const;

/** 기본 학파 프로파일 ID (data/profiles/default.yaml, T0.11) */
export const DEFAULT_SCHOOL_PROFILE_ID = 'default';

export type Stem = (typeof STEMS)[number];
export type Trigram = (typeof TRIGRAMS)[number];
export type InitialSound = (typeof INITIAL_SOUNDS)[number];
export type SoundClass = (typeof SOUND_CLASSES)[number];
export type SoundElementVariant = (typeof SOUND_ELEMENT_VARIANTS)[number];
export type GyeokgukSelectionStep = (typeof GYEOKGUK_SELECTION_STEPS)[number];
export type GyeokgukOutcomeKind = (typeof GYEOKGUK_OUTCOME_KINDS)[number];
export type SpecialStructureRule = (typeof SPECIAL_STRUCTURE_RULES)[number];
export type MonthHalf = (typeof MONTH_HALVES)[number];
export type YongsinRelation = (typeof YONGSIN_RELATIONS)[number];
export type Branch = (typeof BRANCHES)[number];
export type FiveElement = (typeof FIVE_ELEMENTS)[number];
export type YinYang = (typeof YIN_YANG)[number];
export type SolarTermKind = (typeof SOLAR_TERM_KINDS)[number];
export type TenGod = (typeof TEN_GODS)[number];
export type TenGodGroup = (typeof TEN_GOD_GROUPS)[number];
export type StrengthLevel = (typeof STRENGTH_LEVELS)[number];
export type YongsinRole = (typeof YONGSIN_ROLES)[number];
export type YongsinAbundance = (typeof YONGSIN_ABUNDANCES)[number];
export type YongsinRolesVariant = (typeof YONGSIN_ROLES_VARIANTS)[number];
export type EokbuYongsinVariant = (typeof EOKBU_YONGSIN_VARIANTS)[number];
export type GyeokgukSelectionVariant = (typeof GYEOKGUK_SELECTION_VARIANTS)[number];
export type StrengthBorderRule = (typeof STRENGTH_BORDER_RULES)[number];
export type StrengthRootRule = (typeof STRENGTH_ROOT_RULES)[number];
export type StrengthCombinationRule = (typeof STRENGTH_COMBINATION_RULES)[number];
export type BalancedYongsinRule = (typeof BALANCED_YONGSIN_RULES)[number];
export type BorderOutputRule = (typeof BORDER_OUTPUT_RULES)[number];
export type BorderRowStep = (typeof BORDER_ROW_STEPS)[number];
export type FollowChildRule = (typeof FOLLOW_CHILD_RULES)[number];
export type FollowStrongRule = (typeof FOLLOW_STRONG_RULES)[number];
export type HwagiRule = (typeof HWAGI_RULES)[number];
export type JeonwangRule = (typeof JEONWANG_RULES)[number];
export type JeonwangYongsinRule = (typeof JEONWANG_YONGSIN_RULES)[number];
export type HeldYongsinRule = (typeof HELD_YONGSIN_RULES)[number];
export type DiseaseHuisinRule = (typeof DISEASE_HUISIN_RULES)[number];
export type ElementRelation = (typeof ELEMENT_RELATIONS)[number];
export type HiddenStemRole = (typeof HIDDEN_STEM_ROLES)[number];
export type HiddenStemsVariant = (typeof HIDDEN_STEMS_VARIANTS)[number];
export type TwelveStage = (typeof TWELVE_STAGES)[number];
export type StageDirection = (typeof STAGE_DIRECTIONS)[number];
export type TwelveStagesVariant = (typeof TWELVE_STAGES_VARIANTS)[number];
export type CardinalDirection = (typeof CARDINAL_DIRECTIONS)[number];
export type PunishmentGroup = (typeof PUNISHMENT_GROUPS)[number];
export type BranchDestructionsVariant = (typeof BRANCH_DESTRUCTIONS_VARIANTS)[number];
export type SinsalId = (typeof SINSAL_IDS)[number];
export type ExtendedSinsalId = (typeof EXTENDED_SINSAL_IDS)[number];
export type SinsalGroup = (typeof SINSAL_GROUPS)[number];
export type TwelveSpiritPosition = (typeof TWELVE_SPIRIT_POSITIONS)[number];
export type SinsalNature = (typeof SINSAL_NATURES)[number];
export type SinsalBasisPosition = (typeof SINSAL_BASIS_POSITIONS)[number];
export type YanginVariant = (typeof YANGIN_VARIANTS)[number];

/** 원 한 바퀴 각도 */
export const FULL_CIRCLE_DEGREES = 360;

/** 24절기 사이의 태양황경 간격 (360° ÷ 24) */
export const SOLAR_TERM_INTERVAL_DEGREES = 15;

/** 24절기 개수 */
export const SOLAR_TERM_COUNT = FULL_CIRCLE_DEGREES / SOLAR_TERM_INTERVAL_DEGREES;

/** 'HH:MM' 형식 시각 */
export const CLOCK_TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
