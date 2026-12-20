import type { Ganji } from '../ganji/sexagenary';

/** 기둥 자리: 연주·월주·일주·시주 (순서대로) */
export const PILLAR_POSITIONS = ['year', 'month', 'day', 'hour'] as const;

export type PillarPosition = (typeof PILLAR_POSITIONS)[number];

/**
 * 4주(사주 8글자). 기둥 하나는 육십갑자 간지 하나다.
 * 출생 시각을 모르면 시주는 null이고, 시주 관련 항목은 '판단 불가'로 표시한다 (FR-CAL-12).
 */
export interface FourPillars {
  readonly year: Ganji;
  readonly month: Ganji;
  readonly day: Ganji;
  readonly hour: Ganji | null;
}
