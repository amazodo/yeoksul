import { BRANCHES, getTableRows, STEMS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { positiveModulo } from '../util/math';
import { gongmangOf, isGongmang, xunOf } from './gongmang';
import { formatGanji, ganjiAt, sexagenaryCycle } from './sexagenary';

const cycle = sexagenaryCycle();

describe('독립 대조표 — lunar-javascript v1.7.9 (DV-D15)', () => {
  // LunarUtil.XUN·XUN_KONG과 getXunIndex: (천간 순번 − 지지 순번)을 12로 나눈 나머지 ÷ 2
  const XUN = ['甲子', '甲戌', '甲申', '甲午', '甲辰', '甲寅'];
  const XUN_KONG = ['戌亥', '申酉', '午未', '辰巳', '寅卯', '子丑'];

  /** lunar-javascript의 순 번호 계산식 */
  function lunarXunIndex(stemIndex: number, branchIndex: number): number {
    return Math.floor(positiveModulo(stemIndex - branchIndex, BRANCHES.length) / 2);
  }

  it('60갑자 전체의 순 머리와 공망이 같다', () => {
    for (const ganji of cycle) {
      const xunIndex = lunarXunIndex(STEMS.indexOf(ganji.stem), BRANCHES.indexOf(ganji.branch));
      const xun = xunOf(ganji);
      expect(formatGanji(xun.head)).toBe(XUN[xunIndex]);
      expect(xun.voidBranches.join('')).toBe(XUN_KONG[xunIndex]);
    }
  });
});

describe('독립 대조표 — 중국어 위키백과 「空亡」 旬中空亡 (CM-D11)', () => {
  it('甲子旬 戌亥, 甲戌旬 申酉, 甲申旬 午未, 甲午旬 辰巳, 甲辰旬 寅卯, 甲寅旬 子丑', () => {
    const table: Record<string, string> = {
      甲子: '戌亥',
      甲戌: '申酉',
      甲申: '午未',
      甲午: '辰巳',
      甲辰: '寅卯',
      甲寅: '子丑',
    };
    const heads = cycle.filter((ganji) => ganji.stem === '甲');
    expect(heads).toHaveLength(6);
    for (const head of heads) {
      expect(gongmangOf(head).join('')).toBe(table[formatGanji(head)]);
    }
  });
});

describe('원문 대조 — 『三命通會』 卷三 (DV-D29)', () => {
  it('"甲子旬遁至酉而十干足所以無戌亥": 甲子~癸酉 10개의 공망은 戌·亥이다', () => {
    const members = cycle.slice(0, STEMS.length);
    expect(formatGanji(members.at(-1) ?? ganjiAt(0))).toBe('癸酉');
    for (const ganji of members) {
      expect(gongmangOf(ganji)).toEqual(['戌', '亥']);
    }
  });
});

describe('구조 검사', () => {
  const branchYinYang = new Map(
    getTableRows('earthly-branches').map((row) => [row.branch, row.yinYang]),
  );

  it('순 하나의 지지 10개와 공망 2개가 겹치지 않고 12지지를 모두 채운다 ("有支而無干")', () => {
    for (const ganji of cycle) {
      const head = xunOf(ganji).head;
      const inXun = cycle.slice(head.index, head.index + STEMS.length).map((item) => item.branch);
      const all = [...inXun, ...gongmangOf(ganji)];
      expect(new Set(all).size).toBe(BRANCHES.length);
    }
  });

  it('같은 순의 간지 10개는 순 머리와 공망이 같고, 여섯 순이 60갑자를 나눈다', () => {
    const heads = new Set(cycle.map((ganji) => formatGanji(xunOf(ganji).head)));
    expect(heads.size).toBe(cycle.length / STEMS.length);
    for (const ganji of cycle) {
      const head = xunOf(ganji).head;
      expect(head.stem).toBe('甲');
      expect(ganji.index - head.index).toBe(STEMS.indexOf(ganji.stem));
    }
  });

  it('공망은 [양지, 음지] 순서이고, 기준 간지 자신의 지지는 공망이 아니다', () => {
    for (const ganji of cycle) {
      const [yangBranch, yinBranch] = gongmangOf(ganji);
      expect(branchYinYang.get(yangBranch)).toBe('yang');
      expect(branchYinYang.get(yinBranch)).toBe('yin');
      expect(isGongmang(ganji, ganji.branch)).toBe(false);
    }
  });

  it('순번이 60 이상이거나 음수여도 같은 간지로 계산한다', () => {
    expect(gongmangOf({ index: 60 })).toEqual(gongmangOf({ index: 0 }));
    expect(gongmangOf({ index: -1 })).toEqual(gongmangOf({ index: 59 }));
  });
});

describe('isGongmang', () => {
  it('甲子 기준으로 戌·亥만 공망이다', () => {
    const base = ganjiAt(0);
    expect(BRANCHES.filter((branch) => isGongmang(base, branch))).toEqual(['戌', '亥']);
  });
});
