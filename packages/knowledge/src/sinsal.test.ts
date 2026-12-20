import { describe, expect, it } from 'vitest';

import { KNOWLEDGE } from './generated/knowledge';
import { BRANCHES, SINSAL_IDS, STEMS } from './schema/constants';
import { getTableRows } from './tables';

const definitions = getTableRows('sinsal');

/** 간지의 천간·지지 음양이 같은지 (육십갑자에 있는 간지인지) */
function isSexagenary(stem: string, branch: string): boolean {
  const stemIndex = STEMS.indexOf(stem as (typeof STEMS)[number]);
  const branchIndex = BRANCHES.indexOf(branch as (typeof BRANCHES)[number]);
  return stemIndex >= 0 && branchIndex >= 0 && stemIndex % 2 === branchIndex % 2;
}

describe('신살 정의 테이블 (sinsal)', () => {
  it('1군 신살 8종이 기호 어휘(SINSAL_IDS) 순서대로 있다', () => {
    expect(definitions.map((row) => row.id)).toEqual([...SINSAL_IDS]);
  });

  it('산출표로 적은 테이블이 모두 실제로 있다', () => {
    const tableIds = new Set(KNOWLEDGE.tables.map((table) => table.id));
    expect(definitions.filter((row) => !tableIds.has(row.table))).toEqual([]);
  });

  it('기준은 Q6을 따른다: 일간·일지 기본, 병기는 연간·연지', () => {
    for (const row of definitions) {
      expect(row.basis.startsWith('year')).toBe(false);
      if (row.alternateBasis !== undefined) {
        expect(row.alternateBasis).toBe(row.basis.replace('day', 'year'));
      }
    }
  });

  it('용어집에 8종 항목이 모두 있다', () => {
    const glossaryIds = new Set(
      KNOWLEDGE.glossaries.flatMap((glossary) => glossary.entries.map((entry) => entry.id)),
    );
    expect(SINSAL_IDS.filter((id) => !glossaryIds.has(id))).toEqual([]);
  });
});

describe('신살 산출표', () => {
  it('천을귀인: 10천간 순서이고 양귀·음귀가 서로 다르다', () => {
    const rows = getTableRows('sinsal-cheoneul-gwiin');
    expect(rows.map((row) => row.stem)).toEqual([...STEMS]);
    expect(rows.filter((row) => row.yangBranch === row.yinBranch)).toEqual([]);
  });

  it('삼합 기준 신살: 삼합 4국의 오행마다 한 행씩 있다', () => {
    const elements = getTableRows('branch-three-combinations').map((row) => row.element);
    const rows = getTableRows('sinsal-by-three-combination');
    expect(rows.map((row) => row.element)).toEqual(elements);
  });

  it('양인: 음간 포함 변형은 기본 변형(양간만)을 모두 포함한다', () => {
    const all = getTableRows('sinsal-yangin', 'all-stems');
    expect(all.map((row) => row.stem)).toEqual([...STEMS]);
    for (const row of getTableRows('sinsal-yangin', 'yang-stems')) {
      expect(all).toContainEqual(row);
    }
  });

  it('괴강·백호: 육십갑자에 있는 간지이고 중복이 없다', () => {
    for (const id of ['sinsal-goegang', 'sinsal-baekho'] as const) {
      const rows = getTableRows(id);
      expect(rows.every((row) => isSexagenary(row.stem, row.branch))).toBe(true);
      const keys = rows.map((row) => `${row.stem}${row.branch}`);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });
});
