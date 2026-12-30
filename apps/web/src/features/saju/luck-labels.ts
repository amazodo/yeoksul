/**
 * 운의 흐름 문장 (T4.8): 대운 요약, 계산 방식(전문가), 운과 원국 관계 줄, 역할 줄.
 * 대운수 셈은 Q5 결정(T4.1)을 따른다: 3일 = 1년, 분 단위 거리, 반올림(최소 1), 만 나이와 교운 연월.
 */
import {
  branchAttributes,
  DAEUN_SPAN_YEARS,
  daeunStartAgeOf,
  stemAttributes,
  type Daeun,
  type DaeunCalculation,
  type DaeunDirection,
  type DaeunPillar,
  type Ganji,
  type LuckInteraction,
  type LuckPairRelation,
  type Sex,
  type UtcInstant,
} from '@yeoksul/engine';
import type { LuckRole } from '@yeoksul/knowledge';

import { FEATURES } from '@/lib/feature-flags';

import { elementLabel, plainElementName, YIN_YANG_LABELS } from './labels';
import { BRANCH_RELATION_TERMS, branchRelationDetail, elementSuffix, slotLabel } from './reading';
import { formatLocal, localClockOf } from './time-format';
import { YONGSIN_ROLE_LABELS } from './yongsin-labels';
import type { DaeunView } from './luck-view';

const MINUTES_PER_HOUR = 60;
const MINUTES_PER_DAY = 1440;
/** 다른 해석의 대운을 한 줄에 미리 보이는 칸 수 */
const ALTERNATIVE_PREVIEW_PILLARS = 3;

/** 대운 방향 */
export const DAEUN_DIRECTION_LABELS: Readonly<Record<DaeunDirection, string>> = {
  forward: '순행',
  backward: '역행',
};

const SEX_LABELS: Readonly<Record<Sex, string>> = { male: '남자', female: '여자' };

/** 간지 두 글자 */
export function ganjiText(ganji: Ganji): string {
  return `${ganji.stem}${ganji.branch}`;
}

/** 교운 연월 '2031년 3월' (그때 한국 시계) */
export function monthLabel(instant: UtcInstant): string {
  const local = localClockOf(instant);
  return `${String(local.year)}년 ${String(local.month)}월`;
}

/** 대운 한 칸의 나이 범위 '만 9~18세' */
export function daeunAgeLabel(pillar: DaeunPillar): string {
  const last = pillar.startAge + DAEUN_SPAN_YEARS - 1;
  return `만 ${String(pillar.startAge)}~${String(last)}세`;
}

/** 쉬운 모드의 10년 한 칸: '만 33~42세, 2023년부터' (T20.1) */
export function daeunYearsLabel(pillar: DaeunPillar): string {
  return `${daeunAgeLabel(pillar)}, ${String(localClockOf(pillar.handover).year)}년부터`;
}

/** 역할 이름 (억부 보류면 '역할 보류') */
export function roleLabel(role: LuckRole): string {
  return role === 'none' ? '역할 보류' : YONGSIN_ROLE_LABELS[role];
}

/** 운 천간·지지의 오행과 역할 한 줄 */
export function roleLine(interaction: LuckInteraction): string {
  const { luck, stemRole, branchRole } = interaction;
  const stem = `천간 ${luck.stem} ${elementLabel(stemAttributes(luck.stem).element)} ${roleLabel(stemRole)}`;
  const branch = `지지 ${luck.branch} ${elementLabel(branchAttributes(luck.branch).element)} ${roleLabel(branchRole)}`;
  return `${stem} · ${branch}`;
}

/** 쉬운 모드: 운으로 들어오는 기운 (같은 오행이면 한 번만) */
export function energyLine({ luck }: LuckInteraction): string {
  const elements = [stemAttributes(luck.stem).element, branchAttributes(luck.branch).element];
  return `들어오는 기운: ${[...new Set(elements)].map(plainElementName).join(', ')}`;
}

/** 운과 원국의 합·충·형·파·해와 운이 갖추는 삼합·방합 (원진은 신살 영역처럼 뺀다) */
export function luckRelationLines(interaction: LuckInteraction): string[] {
  const { luck } = interaction;
  const stems = interaction.stemRelations.map((item) => {
    const combination = item.relation.kind === 'combination';
    const element = item.relation.kind === 'combination' ? item.relation.element : undefined;
    return `운 ${luck.stem} · ${slotLabel(item.position, 'stem')} ${item.stem}: 천간${combination ? '합' : '충'}${elementSuffix(element)}`;
  });
  const branches = interaction.branchRelations
    .filter((item) => item.relation.kind !== 'wonjin')
    .map((item) => {
      const [, name] = BRANCH_RELATION_TERMS[item.relation.kind];
      return `운 ${luck.branch} · ${slotLabel(item.position, 'branch')} ${item.branch}: ${name}${branchRelationDetail(item.relation)}`;
    });
  const groups = interaction.groups.map((group) => {
    const where = group.positions.map((position) => slotLabel(position, 'branch')).join('·');
    const name = group.kind === 'three-combination' ? '삼합' : '방합';
    return `${group.branches.join('')} (운 + ${where}): ${name}${elementSuffix(group.element)}`;
  });
  return [...stems, ...branches, ...groups];
}

/** 세운과 그해 대운 사이의 합·충 줄 */
export function versusLines(daeun: DaeunPillar, seun: Ganji, versus: LuckPairRelation): string[] {
  const head = `대운 ${ganjiText(daeun.ganji)} · 세운 ${ganjiText(seun)}`;
  const stems = versus.stemRelations.map(
    (item) =>
      `${head}: 천간${item.kind === 'combination' ? `합${elementSuffix(item.element)}` : '충'}`,
  );
  const branches = versus.branchRelations
    .filter((item) => item.kind !== 'wonjin')
    .map((item) => `${head}: ${BRANCH_RELATION_TERMS[item.kind][1]}${branchRelationDetail(item)}`);
  return [...stems, ...branches];
}

/** 첫 대운이 드는 때. 첫돌 전에 들면 표의 '만 1세'와 어긋나지 않게 관례임을 밝힌다 (T18.3) */
function daeunStartLabel({ startAge, span, handover }: Daeun['start']): string {
  const month = monthLabel(handover);
  if (span.years > 0 || startAge === 0) return `만 ${String(startAge)}세(${month})부터`;
  return `첫돌이 되기 전인 ${month}부터`;
}

/** 대운 요약 */
export function daeunSummary(view: DaeunView): string {
  const { start } = view.calculation.primary;
  const custom = start.span.years === 0 && start.startAge > 0 ? ' 표의 나이는 1부터 셉니다.' : '';
  const first = `대운은 ${daeunStartLabel(start)} 10년마다 바뀝니다(${DAEUN_DIRECTION_LABELS[start.direction]}).${custom}`;
  if (view.current === null) return `${first} 아직 첫 대운이 들기 전입니다.`;
  return `${first} 지금은 ${ganjiText(view.current.ganji)} 대운(${daeunAgeLabel(view.current)})입니다.`;
}

/** 분 → 'N일 N시간 N분' */
function distanceLabel(minutes: number): string {
  const rounded = Math.round(minutes);
  const days = Math.floor(rounded / MINUTES_PER_DAY);
  const hours = Math.floor((rounded % MINUTES_PER_DAY) / MINUTES_PER_HOUR);
  return `${String(days)}일 ${String(hours)}시간 ${String(rounded % MINUTES_PER_HOUR)}분`;
}

/** 대운 나이의 환산 비율. 책 이름은 근거를 보일 때만 붙인다 (T17.1) */
const DAEUN_RATIO = FEATURES.evidence ? '3일 = 1년 (『三命通會』 「論大運」)' : '3일 = 1년';

/** 전문가 모드의 대운 계산 방식 (FR-LUCK-02) */
export function daeunMethodLines(daeun: Daeun, sex: Sex): string[] {
  const { start } = daeun;
  const yinYang = YIN_YANG_LABELS[stemAttributes(daeun.yearPillar.stem).yinYang];
  const { years, months, days, hours } = start.span;
  const floorAge = daeunStartAgeOf(start.distanceMinutes, 'floor');
  return [
    `순역: 연간 ${daeun.yearPillar.stem}(${yinYang}) · ${SEX_LABELS[sex]} → ${DAEUN_DIRECTION_LABELS[start.direction]} (양남음녀는 순행, 음남양녀는 역행)`,
    `기준 절: ${start.jeol.term.korean} ${formatLocal(localClockOf(start.jeol.instant))} (순행은 다음 절, 역행은 지난 절)`,
    `출생부터 절입까지: ${distanceLabel(start.distanceMinutes)}`,
    `환산: ${DAEUN_RATIO} → ${String(years)}년 ${String(months)}개월 ${String(days)}일 ${String(Math.floor(hours))}시간`,
    `대운수: 만 ${String(start.startAge)}세 (반올림하되 1보다 작으면 1, 버림이면 만 ${String(floorAge)}세)`,
    `첫 교운: ${formatLocal(localClockOf(start.handover))}. 대운 간지는 월주 ${ganjiText(daeun.monthPillar)}에서 ${start.direction === 'forward' ? '하나씩 앞으로' : '하나씩 뒤로'} 간다`,
  ];
}

/** 쉬운 모드: 10년 운이 달라질 수 있는 까닭 (T20.1). 달라질 일이 없으면 null */
export function easyAlternativeText(calculation: DaeunCalculation): string | null {
  if (calculation.alternatives.length === 0) return null;
  const reason =
    calculation.basis === 'day-range'
      ? '태어난 시각을 몰라서'
      : '사주의 달이 바뀌는 때 가까이에 태어나서';
  return `${reason}, 운이 바뀌는 나이와 풀이가 조금 다를 수 있어요.`;
}

/** 시각 모름·경계 출생이면 다른 해석의 대운 한 줄씩 */
export function alternativeLines(calculation: DaeunCalculation): string[] {
  return calculation.alternatives.map(
    (daeun) =>
      `월주 ${ganjiText(daeun.monthPillar)} · ${DAEUN_DIRECTION_LABELS[daeun.start.direction]} · 만 ${String(daeun.start.startAge)}세부터 (${daeun.pillars
        .slice(0, ALTERNATIVE_PREVIEW_PILLARS)
        .map((pillar) => ganjiText(pillar.ganji))
        .join(' ')} …)`,
  );
}
