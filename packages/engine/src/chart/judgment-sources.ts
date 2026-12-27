/**
 * 판단마다 근거 자료 (T3.11, M3 '모든 판단에 근거 출력'): 강약·억부 용신·용신 역할·조후·격국.
 * 행에 출처가 없으면 그 표의 출처를 물려받는다. 억부·조후 관계의 근거는 관계 규칙 카드(T3.8)가 낸다.
 */
import type { Citation } from '@yeoksul/knowledge';
import { getJudgmentRows, getJudgmentSources } from '@yeoksul/knowledge/judgments';

import type { GyeokgukResult } from './gyeokguk';
import type { JohuYongsin } from './johu-yongsin';
import type { ProfileJudgment } from './profile-comparison';
import {
  FOLLOWED_YONGSIN_BASIS,
  TENTATIVE_OUTPUT_BASIS,
  type EokbuJudgment,
} from './special-structures';
import { STRENGTH_SOURCES } from './strength';

/** 근거를 내는 판단 */
export const JUDGMENT_ASPECTS = ['strength', 'eokbu', 'roles', 'johu', 'gyeokguk'] as const;

export type JudgmentAspect = (typeof JUDGMENT_ASPECTS)[number];

/** 판단별 근거. 억부 용신을 정하지 않았으면 역할(roles)은 빈 배열 */
export type JudgmentSources = Readonly<Record<JudgmentAspect, readonly Citation[]>>;

/** 행 출처, 없으면 표 출처 */
function rowSources(
  row: { readonly sources?: readonly Citation[] | undefined },
  tableSources: readonly Citation[],
): readonly Citation[] {
  return row.sources ?? tableSources;
}

/** 특수 구조에서 낸 용신의 근거: 전왕 순세, 보류한 사주의 잠정 용신(T9.1: 식상 근거나 쓴 규칙 행) */
function specialYongsinSources(eokbu: Extract<EokbuJudgment, { special: unknown }>) {
  if (eokbu.status !== 'held') return FOLLOWED_YONGSIN_BASIS.sources;
  if (eokbu.tentative === null) return [];
  return eokbu.tentative.rule === null
    ? TENTATIVE_OUTPUT_BASIS.sources
    : eokbuSources(eokbu.tentative);
}

/** 억부 용신: 쓴 규칙 행, 특수 구조면 그 규칙 행들과 거기서 낸 용신의 근거, 중화 보류면 억부 표 */
function eokbuSources(eokbu: EokbuJudgment): readonly Citation[] {
  if ('special' in eokbu) {
    const table = getJudgmentSources('special-structures');
    return [
      ...eokbu.special.flatMap((item) => rowSources(item.rule, table)),
      ...specialYongsinSources(eokbu),
    ];
  }
  const table = getJudgmentSources('eokbu-yongsin', eokbu.ruleOptions.variant);
  return eokbu.rule === null ? table : rowSources(eokbu.rule, table);
}

/** 조후 용신: 조후 표의 자료에 그 칸의 원문 위치를 붙인다 */
function johuSources(johu: JohuYongsin): readonly Citation[] {
  return getJudgmentSources('johu-yongsin').map((source) => ({
    id: source.id,
    locator: johu.row.locator,
  }));
}

/** 격국: 격을 정한 취격 단계 행과 성패 규칙 행 */
function gyeokgukSources(result: GyeokgukResult): readonly Citation[] {
  const table = getJudgmentSources('gyeokguk-selection', result.selectionVariant);
  const step = getJudgmentRows('gyeokguk-selection', result.selectionVariant).find(
    (row) => row.basis === result.basis && row.step === result.step,
  );
  const outcomes = getJudgmentSources('gyeokguk-outcomes');
  return [
    ...(step === undefined ? table : rowSources(step, table)),
    ...result.matchedRules.flatMap((row) => rowSources(row, outcomes)),
  ];
}

/** 프로파일 판단 하나의 판단별 근거 */
export function judgmentSourcesOf(judgment: ProfileJudgment): JudgmentSources {
  const { eokbu, johu } = judgment.yongsin;
  return {
    strength: STRENGTH_SOURCES,
    eokbu: eokbuSources(eokbu),
    roles:
      eokbu.status === 'decided'
        ? getJudgmentSources('yongsin-roles', eokbu.roleOptions.variant)
        : [],
    johu: johuSources(johu),
    gyeokguk: gyeokgukSources(judgment.gyeokguk),
  };
}
