/**
 * 학파 프로파일 비교 (T3.8, FR-YS-06): 같은 원국을 프로파일마다 강약·용신(억부·조후)·격국으로 판단해 나란히 낸다.
 * 프로파일 설정 가운데 강약 득령 기준(settings.strength), 취격 기준(gyeokgukBasis), 지장간·역할 정의 변형(tableVariants),
 * 병인 희신 처리(settings.yongsin.diseaseHuisin)를 쓴다.
 */
import {
  listSchoolProfiles,
  type HiddenStemsVariant,
  type SchoolProfileDocument,
} from '@yeoksul/knowledge';

import type { FourPillars } from '../types/pillars';
import type { MonthTiming } from '../types/result';
import type { YongsinRoleOptions } from './eokbu-yongsin';
import { gyeokguk, type GyeokgukResult } from './gyeokguk';
import { analyzeStrength, type StrengthAnalysis } from './strength';
import { compareYongsin, type YongsinComparison } from './yongsin-comparison';

/** 프로파일 하나의 판단 */
export interface ProfileJudgment {
  readonly profileId: string;
  readonly title: string;
  readonly strength: StrengthAnalysis;
  readonly yongsin: YongsinComparison;
  readonly gyeokguk: GyeokgukResult;
}

/**
 * 프로파일끼리 견주는 항목: 강약 / 억부 용신(보류 포함) / 억부·조후 관계 / 격국 이름.
 * 조후 용신은 일간·월지(·보름)로만 정해 프로파일과 상관없으므로 넣지 않는다.
 */
export const PROFILE_COMPARISON_ASPECTS = ['strength', 'eokbu', 'relation', 'gyeokguk'] as const;

export type ProfileComparisonAspect = (typeof PROFILE_COMPARISON_ASPECTS)[number];

/** 프로파일 비교 결과 */
export interface ProfileComparison {
  /** 프로파일 순서대로 (기본 프로파일이 맨 앞) */
  readonly judgments: readonly ProfileJudgment[];
  /** 프로파일마다 값이 다른 항목 */
  readonly differences: readonly ProfileComparisonAspect[];
}

/** 프로파일의 희신·기신 정의 (역할 표 변형과 병인 희신 처리) */
export function roleOptionsOf(profile: SchoolProfileDocument): YongsinRoleOptions {
  return {
    variant: profile.tableVariants['yongsin-roles'],
    diseaseHuisin: profile.settings.yongsin.diseaseHuisin,
  };
}

/** 프로파일 설정으로 강약·용신·격국을 판단한다. 시점을 모르면 사령은 본기·투간으로 돌아간다 */
export function profileJudgmentOf(
  pillars: FourPillars,
  profile: SchoolProfileDocument,
  timing?: MonthTiming,
): ProfileJudgment {
  const hiddenStemsVariant: HiddenStemsVariant = profile.tableVariants['hidden-stems'];
  const elapsed = timing === undefined ? {} : { elapsedDaysInMonth: timing.elapsedDaysInMonth };
  const strength = analyzeStrength(pillars, {
    monthBasis: profile.settings.strength.monthBasis,
    hiddenStemsVariant,
    ...elapsed,
  });
  const half = timing === undefined ? {} : { monthHalf: timing.half };
  return {
    profileId: profile.id,
    title: profile.title,
    strength,
    yongsin: compareYongsin(pillars, strength, {
      hiddenStemsVariant,
      ...half,
      roles: roleOptionsOf(profile),
    }),
    gyeokguk: gyeokguk(pillars, strength, {
      basis: profile.settings.gyeokgukBasis,
      hiddenStemsVariant,
      ...elapsed,
    }),
  };
}

/** 견주는 항목의 값 (같은지 보기 위한 문자열) */
export function aspectValueOf(judgment: ProfileJudgment, aspect: ProfileComparisonAspect): string {
  const { eokbu } = judgment.yongsin;
  switch (aspect) {
    case 'strength':
      return judgment.strength.level;
    case 'eokbu':
      if (eokbu.status === 'held') return eokbu.special.map((item) => item.kind).join('+');
      return eokbu.roles.find((item) => item.role === 'yongsin')?.element ?? eokbu.status;
    case 'relation':
      return judgment.yongsin.relation;
    case 'gyeokguk':
      return judgment.gyeokguk.gyeokguk;
  }
}

/** 원국을 여러 프로파일(기본: 모두)로 판단해 나란히 내고, 값이 갈리는 항목을 붙인다 */
export function compareProfiles(
  pillars: FourPillars,
  profiles: readonly SchoolProfileDocument[] = listSchoolProfiles(),
  timing?: MonthTiming,
): ProfileComparison {
  const judgments = profiles.map((profile) => profileJudgmentOf(pillars, profile, timing));
  const differences = PROFILE_COMPARISON_ASPECTS.filter(
    (aspect) => new Set(judgments.map((judgment) => aspectValueOf(judgment, aspect))).size > 1,
  );
  return { judgments, differences };
}
