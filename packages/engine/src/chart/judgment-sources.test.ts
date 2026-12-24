/**
 * 판단별 근거 (T3.11, M3 '모든 판단에 근거 출력'): 고전 명조 249개와 자문 판정지 명조 24개를
 * 학파 프로파일마다 판단해, 강약·억부 용신·역할·조후·격국·억부·조후 관계에 자료 ID가 빠짐없이 붙는지 본다.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listSchoolProfiles } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { extractSourceIds } from '@yeoksul/knowledge/validation';
import { describe, expect, it } from 'vitest';

import type { FourPillars } from '../types/pillars';
import { loadClassicalCharts } from './classical-charts.fixture';
import { JUDGMENT_ASPECTS, judgmentSourcesOf } from './judgment-sources';
import { profileJudgmentOf } from './profile-comparison';
import { q3SheetCases } from './q3-sheet.fixture';

/** 자료 목록 폴더 (resource/*.md 표의 첫 칸이 자료 ID) */
const RESOURCE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../resource');

/** 정의된 자료 ID 전체 */
const KNOWN_SOURCE_IDS = extractSourceIds(
  readdirSync(RESOURCE_DIR)
    .filter((name) => name.endsWith('.md'))
    .map((name) => readFileSync(join(RESOURCE_DIR, name), 'utf8')),
);

/** 억부·조후 관계 → 설명 카드 출처 수 */
const RELATION_CARD_SOURCES = new Map(
  listRuleCards()
    .filter((card) => card.then.tags.includes('yongsin'))
    .map((card) => [card.id, card.sources.length]),
);

describe('판단별 근거 (T3.11)', () => {
  const charts: FourPillars[] = [
    ...loadClassicalCharts().charts.values(),
    ...q3SheetCases().map((item) => item.pillars),
  ];
  const judgments = listSchoolProfiles().flatMap((profile) =>
    charts.map((pillars) => profileJudgmentOf(pillars, profile)),
  );

  it('명조 273개 × 프로파일마다 강약·억부·조후·격국에 근거가 있고, 억부를 정했으면 역할에도 있다', () => {
    expect(charts).toHaveLength(273);
    const missing = judgments.flatMap((judgment) => {
      const sources = judgmentSourcesOf(judgment);
      const decided = judgment.yongsin.eokbu.status === 'decided';
      return JUDGMENT_ASPECTS.filter((aspect) =>
        aspect === 'roles' ? decided !== sources.roles.length > 0 : sources[aspect].length === 0,
      ).map((aspect) => `${judgment.profileId}:${aspect}`);
    });
    expect(missing).toEqual([]);
  });

  it('억부·조후 관계마다 출처가 있는 설명 카드가 있다', () => {
    const relations = new Set(judgments.map((judgment) => judgment.yongsin.relation));
    for (const relation of relations) {
      expect(RELATION_CARD_SOURCES.get(`yongsin-relation-${relation}`), relation).toBeGreaterThan(
        0,
      );
    }
  });

  it('근거의 자료 ID는 모두 resource/ 목록에 있다', () => {
    const ids = new Set(
      judgments.flatMap((judgment) =>
        Object.values(judgmentSourcesOf(judgment)).flatMap((sources) =>
          sources.map((source) => source.id),
        ),
      ),
    );
    expect([...ids].filter((id) => !KNOWN_SOURCE_IDS.has(id))).toEqual([]);
  });
});
