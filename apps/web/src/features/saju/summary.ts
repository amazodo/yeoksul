import type { ChartAnalysis, FourPillars } from '@yeoksul/engine';
import { TEN_GOD_GROUPS, getTableRows, type TenGodGroup } from '@yeoksul/knowledge';

import { chartColumns, elementCounts } from './chart';
import { YIN_YANG_LABELS, elementLabel } from './labels';
import { withSubject, withTopic } from './particles';

const TEN_GOD_ROWS = new Map(getTableRows('ten-gods').map((row) => [row.id, row]));
const GROUP_LABELS = new Map(getTableRows('ten-gods').map((row) => [row.group, row.groupKorean]));

/** 일간 문장 */
function dayMasterLine(pillars: FourPillars): string {
  const day = chartColumns(pillars).find((column) => column.position === 'day')?.stem;
  if (day === null || day === undefined) return '';
  return `일간은 ${day.char}(${day.korean}) — ${YIN_YANG_LABELS[day.yinYang]}의 ${elementLabel(day.element)}입니다. 십신은 모두 이 일간을 기준으로 정합니다.`;
}

/** 오행 많고 없음 문장 */
function elementLine(pillars: FourPillars): string {
  const counts = elementCounts(pillars);
  const max = Math.max(...counts.map((item) => item.count));
  const most = counts.filter((item) => item.count === max).map((item) => item.label);
  const missing = counts.filter((item) => item.count === 0).map((item) => item.label);
  const mostText = `${withSubject(most.join('·'))}${most.length > 1 ? ' 각' : ''} ${String(max)}글자로 가장 많고`;
  const missingText =
    missing.length === 0 ? '다섯 오행이 모두 있습니다' : `${withTopic(missing.join('·'))} 없습니다`;
  return `오행은 ${mostText}, ${missingText} (천간·지지 기준, 지장간 제외).`;
}

/** 십신 묶음별 글자 수 (일간 뺀 천간 + 지지 정기) */
export function tenGodGroupCounts(analysis: ChartAnalysis): Map<TenGodGroup, number> {
  const ids = analysis.pillars.flatMap((pillar) =>
    pillar.stemTenGod === null ? [pillar.branchTenGod] : [pillar.stemTenGod, pillar.branchTenGod],
  );
  const counts = new Map<TenGodGroup, number>(TEN_GOD_GROUPS.map((group) => [group, 0]));
  for (const id of ids) {
    const group = TEN_GOD_ROWS.get(id)?.group;
    if (group !== undefined) counts.set(group, (counts.get(group) ?? 0) + 1);
  }
  return counts;
}

/** 십신 묶음 문장 */
function tenGodLine(analysis: ChartAnalysis): string {
  const counts = [...tenGodGroupCounts(analysis)];
  const total = counts.reduce((sum, [, count]) => sum + count, 0);
  const list = counts
    .map(([group, count]) => `${GROUP_LABELS.get(group) ?? group} ${String(count)}`)
    .join(' · ');
  const missing = counts
    .filter(([, count]) => count === 0)
    .map(([group]) => GROUP_LABELS.get(group) ?? group);
  const missingText = missing.length === 0 ? '' : ` ${withTopic(missing.join('·'))} 없습니다.`;
  return `십신 묶음 (일간을 뺀 ${String(total)}글자, 지지는 정기 기준): ${list}.${missingText}`;
}

/**
 * 원국 구조 요약: 셀 수 있는 사실만 쓴다 (판단·해석 문장 아님, PRD 7.1).
 * 강약·용신 판단은 Phase 2 규칙과 함께 붙인다.
 */
export function structureLines(pillars: FourPillars, analysis: ChartAnalysis): string[] {
  return [dayMasterLine(pillars), elementLine(pillars), tenGodLine(analysis)];
}
