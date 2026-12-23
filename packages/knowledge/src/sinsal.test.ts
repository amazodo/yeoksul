import { describe, expect, it } from 'vitest';

import { KNOWLEDGE } from './knowledge';
import {
  BRANCHES,
  EXTENDED_SINSAL_IDS,
  SINSAL_IDS,
  STEMS,
  TWELVE_SPIRIT_POSITIONS,
  type Branch,
} from './schema/constants';
import { getTableRows } from './tables';

const definitions = getTableRows('sinsal');

/** 간지의 천간·지지 음양이 같은지 (육십갑자에 있는 간지인지) */
function isSexagenary(stem: string, branch: string): boolean {
  const stemIndex = STEMS.indexOf(stem as (typeof STEMS)[number]);
  const branchIndex = BRANCHES.indexOf(branch as (typeof BRANCHES)[number]);
  return stemIndex >= 0 && branchIndex >= 0 && stemIndex % 2 === branchIndex % 2;
}

describe('신살 정의 테이블 (sinsal)', () => {
  it('1군 8종·2군 18종이 기호 어휘(SINSAL_IDS·EXTENDED_SINSAL_IDS) 순서대로 있다', () => {
    const idsOf = (group: number) =>
      definitions.filter((row) => row.group === group).map((row) => row.id);
    expect(idsOf(1)).toEqual([...SINSAL_IDS]);
    expect(idsOf(2)).toEqual([...EXTENDED_SINSAL_IDS]);
  });

  it('2군의 근거 한 곳 표시(singleSource)는 산출표 문서의 출처 수와 맞는다 (T2.3)', () => {
    const sourceCount = new Map(KNOWLEDGE.tables.map((table) => [table.id, table.sources.length]));
    for (const row of definitions.filter((item) => item.group === 2)) {
      const count = sourceCount.get(row.table) ?? 0;
      expect(count === 1, row.id).toBe(row.singleSource === true);
    }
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

  it('용어집에 1군·2군 항목이 모두 있다', () => {
    const glossaryIds = new Set(
      KNOWLEDGE.glossaries.flatMap((glossary) => glossary.entries.map((entry) => entry.id)),
    );
    const ids = [...SINSAL_IDS, ...EXTENDED_SINSAL_IDS, 'sibi-sinsal'];
    expect(ids.filter((id) => !glossaryIds.has(id))).toEqual([]);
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

  it('간지 목록(음착양차·십악대패)도 육십갑자에 있고 중복이 없다. 십악대패는 천간마다 하나', () => {
    for (const id of ['sinsal-eumchak-yangcha', 'sinsal-sibak-daepae'] as const) {
      const rows = getTableRows(id);
      expect(rows.every((row) => isSexagenary(row.stem, row.branch))).toBe(true);
      expect(new Set(rows.map((row) => `${row.stem}${row.branch}`)).size).toBe(rows.length);
    }
    expect(getTableRows('sinsal-sibak-daepae').map((row) => row.stem)).toEqual([...STEMS]);
  });

  it('문창·금여: 10천간 순서', () => {
    for (const id of ['sinsal-munchang', 'sinsal-geumyeo'] as const) {
      expect(getTableRows(id).map((row) => row.stem)).toEqual([...STEMS]);
    }
  });
});

/** 지지를 n칸 옮긴다 */
function shift(branch: Branch, steps: number): Branch {
  const total = BRANCHES.length;
  const next = BRANCHES[(((BRANCHES.indexOf(branch) + steps) % total) + total) % total];
  if (next === undefined) throw new Error(`지지를 옮길 수 없습니다: ${branch}`);
  return next;
}

describe('신살 2군 산출표의 짜임 (T2.3)', () => {
  it('12신살: 삼합 4국마다 겁살부터 화개까지 열두 지지가 한 칸씩 이어진다', () => {
    const combinations = getTableRows('branch-three-combinations');
    const rows = getTableRows('sinsal-twelve-spirits');
    expect(rows.map((row) => row.element)).toEqual(combinations.map((row) => row.element));
    for (const row of rows) {
      const cycle = TWELVE_SPIRIT_POSITIONS.map((position) => row[position]);
      expect(cycle, row.element).toEqual(cycle.map((_, index) => shift(row.geopsal, index)));
    }
  });

  it('12신살: 역마·년살(도화)·화개는 1군 표와 같고, 장성은 삼합 가운데, 재살은 장성의 충', () => {
    const first = getTableRows('sinsal-by-three-combination');
    const combinations = getTableRows('branch-three-combinations');
    for (const row of getTableRows('sinsal-twelve-spirits')) {
      const base = first.find((item) => item.element === row.element);
      expect([row.yeokma, row.nyeonsal, row.hwagae]).toEqual([
        base?.yeokma,
        base?.dohwa,
        base?.hwagae,
      ]);
      const middle = combinations.find((item) => item.element === row.element)?.branches[1];
      expect(row.jangseong).toBe(middle);
      expect(row.jaesal).toBe(shift(row.jangseong, BRANCHES.length / 2));
    }
  });

  it('고진·과숙: 방합의 바로 다음 지지와 바로 앞 지지', () => {
    const directional = getTableRows('branch-directional-combinations');
    const rows = getTableRows('sinsal-gojin-gwasuk');
    expect(rows.map((row) => row.element)).toEqual(directional.map((row) => row.element));
    for (const row of rows) {
      const [first, , last] =
        directional.find((item) => item.element === row.element)?.branches ?? [];
      expect(row.gojin).toBe(last === undefined ? undefined : shift(last, 1));
      expect(row.gwasuk).toBe(first === undefined ? undefined : shift(first, -1));
    }
  });

  it('천덕: 열두 달이 한 번씩이고 천간·지지 중 하나만, 지지는 子卯午酉월', () => {
    const rows = getTableRows('sinsal-cheondeok');
    expect(new Set(rows.map((row) => row.monthBranch)).size).toBe(BRANCHES.length);
    expect(rows.every((row) => (row.stem === undefined) !== (row.branch === undefined))).toBe(true);
    const branchMonths = rows
      .filter((row) => row.branch !== undefined)
      .map((row) => row.monthBranch);
    expect(branchMonths.sort()).toEqual(['卯', '午', '子', '酉'].sort());
  });

  it('월덕: 삼합 국 오행의 양간', () => {
    const stems = getTableRows('heavenly-stems');
    for (const row of getTableRows('sinsal-woldeok')) {
      const stem = stems.find((item) => item.stem === row.stem);
      expect([stem?.element, stem?.yinYang]).toEqual([row.element, 'yang']);
    }
  });

  it('귀문관: 여섯 쌍이 열두 지지를 한 번씩 쓰고, 원진과 네 쌍이 같다', () => {
    const pairs = getTableRows('sinsal-gwimungwan').map((row) => row.pair);
    expect(new Set(pairs.flat()).size).toBe(BRANCHES.length);
    const wonjin = new Set(getTableRows('branch-wonjin').map((row) => row.pair.join('')));
    expect(pairs.filter((pair) => wonjin.has(pair.join(''))).map((pair) => pair.join(''))).toEqual([
      '丑午',
      '卯申',
      '辰亥',
      '巳戌',
    ]);
  });
});
