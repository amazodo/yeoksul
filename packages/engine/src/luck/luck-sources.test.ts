/**
 * 운 판단별 근거 (T4.9, M4): 고전 명조 250개와 자문 판정지 명조 24개를 학파 프로파일마다 판단하고,
 * 육십갑자 운 60개(대운·세운·월운 간지 전부)를 맞춰 본다. 켜진 운 사실마다 그 사실을 다루는 카드가 맞고,
 * 사실이 꺼지면 카드도 나오지 않으며, 맞은 카드에는 자료 목록에 있는 자료 ID가 붙는지 본다.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listSchoolProfiles, type RuleFacts } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { extractSourceIds } from '@yeoksul/knowledge/validation';
import { describe, expect, it } from 'vitest';

import { analyzeChart } from '../chart/analyze';
import { loadClassicalCharts } from '../chart/classical-charts.fixture';
import { chartFacts } from '../chart/facts';
import { profileJudgmentOf } from '../chart/profile-comparison';
import { q3SheetCases } from '../chart/q3-sheet.fixture';
import { matchRuleCards } from '../chart/rule-match';
import { ganjiAt } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { luckFacts, luckInteractionOf, luckPairRelationOf } from './interaction';

/** 자료 목록 폴더 (resource/*.md 표의 첫 칸이 자료 ID) */
const RESOURCE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../resource');

/** 정의된 자료 ID 전체 */
const KNOWN_SOURCE_IDS = extractSourceIds(
  readdirSync(RESOURCE_DIR)
    .filter((name) => name.endsWith('.md'))
    .map((name) => readFileSync(join(RESOURCE_DIR, name), 'utf8')),
);

/** 운 카드 (T4.7 luck-interaction) */
const LUCK_CARDS = listRuleCards().filter((card) => card.id.startsWith('luck-'));

/** 육십갑자: 대운·세운·월운 간지는 모두 이 안에 있다 */
const SEXAGENARY = Array.from({ length: 60 }, (_, index) => ganjiAt(index));

const GOOD_ROLES = ['yongsin', 'huisin'];
const BAD_ROLES = ['gisin', 'gusin'];

/** 일지 충 카드: 일지 역할로 나눔 (T8.5, RV-022와 같은 꼴) */
function dayClashCard(facts: RuleFacts): string {
  const role = facts['chart.dayBranch.role'];
  if (GOOD_ROLES.includes(role)) return 'luck-clash-day';
  return BAD_ROLES.includes(role) ? 'luck-clash-day-unneeded' : 'luck-clash-day-neutral';
}

/** 세운·대운 충 카드: 일간이 강하면 경계로 읽지 않음 (T8.5, 「岁运」 任氏) */
function versusClashCard(facts: RuleFacts): string {
  return facts['chart.dayMaster.strength'] === 'strong'
    ? 'luck-versus-clash-strong'
    : 'luck-versus-clash';
}

/** 운 사실에서 마땅히 맞아야 할 카드 (카드 조건을 사실 쪽에서 다시 적은 것) */
function expectedCards(facts: RuleFacts): string[] {
  const stem = facts['luck.stem.role'];
  const branch = facts['luck.branch.role'];
  const split =
    (GOOD_ROLES.includes(stem) && BAD_ROLES.includes(branch)) ||
    (BAD_ROLES.includes(stem) && GOOD_ROLES.includes(branch));
  const flags: [boolean, string][] = [
    [split, 'luck-role-split'],
    [facts['luck.clash.day'], dayClashCard(facts)],
    [facts['luck.clash.month'], 'luck-clash-month'],
    [facts['luck.combination.dayMaster'], 'luck-combination-day-master'],
    [facts['luck.group'], 'luck-group'],
    [facts['luck.versus.clash'], versusClashCard(facts)],
    [facts['luck.versus.combination'], 'luck-versus-combination'],
  ];
  const roles = [...new Set([stem, branch])]
    .filter((role) => role !== 'none')
    .map((role) => `luck-role-${role}`);
  return [...roles, ...flags.filter(([on]) => on).map(([, id]) => id)].sort();
}

/** 맞은 운 카드 id */
function matchedCards(facts: RuleFacts): string[] {
  return matchRuleCards(LUCK_CARDS, facts)
    .map((card) => card.id)
    .sort();
}

describe('운 판단별 근거 (T4.9)', () => {
  const charts: FourPillars[] = [
    ...loadClassicalCharts().charts.values(),
    ...q3SheetCases().map((item) => item.pillars),
  ];
  const contexts = listSchoolProfiles().flatMap((profile) =>
    charts.map((pillars) => {
      const judgment = profileJudgmentOf(pillars, profile);
      const analysis = analyzeChart(pillars, profile.tableVariants);
      return {
        pillars,
        eokbu: judgment.yongsin.eokbu,
        base: chartFacts(pillars, analysis, judgment.strength, judgment.yongsin, judgment.gyeokguk),
        variant: profile.tableVariants['branch-destructions'],
      };
    }),
  );

  it('운 카드 15장 모두 자료 목록에 있는 자료 ID를 하나 이상 가진다', () => {
    expect(LUCK_CARDS).toHaveLength(15);
    const unknown = LUCK_CARDS.flatMap((card) =>
      card.sources.length === 0
        ? [`${card.id}:없음`]
        : card.sources.filter((source) => !KNOWN_SOURCE_IDS.has(source.id)).map((s) => s.id),
    );
    expect(unknown).toEqual([]);
  });

  it('명조 274개 × 프로파일 × 운 60개: 켜진 사실마다 카드가 있고, 억부를 정했으면 역할 카드가 있다', () => {
    expect(charts).toHaveLength(274);
    const mismatches: string[] = [];
    const seen = new Set<string>();
    for (const context of contexts) {
      const decided = context.eokbu.status === 'decided';
      for (const luck of SEXAGENARY) {
        const interaction = luckInteractionOf(
          context.pillars,
          luck,
          context.eokbu,
          context.variant,
        );
        const facts = luckFacts(context.base, interaction, null);
        const expected = expectedCards(facts);
        const roleCard = expected.some((id) => id.startsWith('luck-role-'));
        const actual = matchedCards(facts);
        for (const id of actual) seen.add(id);
        if (decided !== roleCard || expected.join() !== actual.join()) {
          mismatches.push(`${luck.stem}${luck.branch}: ${actual.join()} ≠ ${expected.join()}`);
        }
      }
    }
    expect(contexts.length * SEXAGENARY.length).toBe(32_880);
    expect(mismatches).toEqual([]);
    // 빈 통과가 아니다: 세운↔대운 셋을 뺀 열두 장이 모두 한 번 이상 나온다
    expect(LUCK_CARDS.filter((card) => !seen.has(card.id)).map((card) => card.id)).toEqual([
      'luck-versus-clash',
      'luck-versus-clash-strong',
      'luck-versus-combination',
    ]);
  });

  it('대운 60 × 세운 60: 합·충이 있으면 「歲運論」 카드가 맞고, 없으면 맞지 않는다', () => {
    const [context] = contexts;
    if (context === undefined) throw new Error('명조 없음');
    const decided = luckInteractionOf(context.pillars, ganjiAt(0), context.eokbu);
    const mismatches = SEXAGENARY.flatMap((daeun) =>
      SEXAGENARY.flatMap((seun) => {
        const versus = luckPairRelationOf(daeun, seun, context.variant);
        const facts = luckFacts(context.base, decided, versus);
        const expected = expectedCards(facts).filter((id) => id.startsWith('luck-versus-'));
        const actual = matchedCards(facts).filter((id) => id.startsWith('luck-versus-'));
        return expected.join() === actual.join()
          ? []
          : [`${daeun.stem}${daeun.branch}·${seun.stem}`];
      }),
    );
    expect(mismatches).toEqual([]);
  });
});
