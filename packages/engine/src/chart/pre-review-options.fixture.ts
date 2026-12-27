/**
 * T7.4 이전 기본값 (T3~T4 기록 시점): 기신은 한신 예제, 희신은 넘기지 않음, 신강은 식상 먼저, 경계는 보류,
 * 경계 보정 없음, 취격은 회국 먼저, 가종 끔, 전왕 basic. T8.3에 더한 설정(뿌리·지지 합·전왕 순세 용신)은 그 전 동작으로 둔다.
 * 이 기본값으로 쓴 손 계산 사례와 T4.3·T4.4 측정 기록을 그대로 다시 볼 때 쓴다 (docs/tasks/T7.4-defaults.md).
 */
import {
  getSchoolProfile,
  type SchoolProfileDocument,
  type SpecialStructureSettings,
  type StrengthBorderRule,
} from '@yeoksul/knowledge';

import type { EokbuRuleOptions, YongsinRoleOptions } from './eokbu-yongsin';
import { DEFAULT_SPECIAL_SETTINGS } from './special-structures';

/** T7.4 이전 희신·기신 정의 */
export const PRE_REVIEW_ROLES: YongsinRoleOptions = {
  variant: 'hansin-example',
  diseaseHuisin: 'keep',
};

/** T7.4 이전 억부 규칙 */
export const PRE_REVIEW_RULES: EokbuRuleOptions = {
  variant: 'output-first',
  balanced: 'hold',
  borderOutput: 'keep',
};

/** T7.4 이전 특수 구조 조건 */
export const PRE_REVIEW_SPECIAL: SpecialStructureSettings = {
  ...DEFAULT_SPECIAL_SETTINGS,
  falseFollow: false,
  jeonwang: 'basic',
  jeonwangYongsin: 'hold',
  heldYongsin: 'hold',
};

/** T7.4 이전 강약 경계 보정 */
export const PRE_REVIEW_BORDER: StrengthBorderRule = 'none';

/** T7.4 이전 억부·조후 비교 옵션 */
export const PRE_REVIEW_COMPARISON = {
  roles: PRE_REVIEW_ROLES,
  rules: PRE_REVIEW_RULES,
  special: PRE_REVIEW_SPECIAL,
} as const;

/** 용신·강약·특수 구조 설정을 T7.4 이전 기본값으로 */
function preReviewSettings(
  settings: SchoolProfileDocument['settings'],
): SchoolProfileDocument['settings'] {
  return {
    ...settings,
    yongsin: { ...settings.yongsin, diseaseHuisin: 'keep', balanced: 'hold', borderOutput: 'keep' },
    strength: {
      ...settings.strength,
      border: PRE_REVIEW_BORDER,
      roots: 'basic',
      combinations: 'none',
    },
    special: {
      ...settings.special,
      falseFollow: false,
      jeonwang: 'basic',
      jeonwangYongsin: 'hold',
      heldYongsin: 'hold',
    },
  };
}

/** 프로파일의 용신·강약·특수 구조 설정과 판단 표 변형을 T7.4 이전 기본값으로 되돌린다 (계산 표·시각 설정은 그대로) */
export function preReviewProfile(
  profile: SchoolProfileDocument = getSchoolProfile(),
): SchoolProfileDocument {
  const { settings, tableVariants } = profile;
  return {
    ...profile,
    settings: preReviewSettings(settings),
    tableVariants: {
      ...tableVariants,
      'yongsin-roles': PRE_REVIEW_ROLES.variant,
      'eokbu-yongsin': PRE_REVIEW_RULES.variant,
      'gyeokguk-selection': 'combination-first',
    },
  };
}
