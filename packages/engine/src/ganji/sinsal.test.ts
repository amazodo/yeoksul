import { BRANCHES, getTableRows, STEMS, type Branch, type Stem } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { itemAt, positiveModulo } from '../util/math';
import { branchRelationsOf } from './relations';
import { formatGanji, sexagenaryCycle } from './sexagenary';
import {
  cheoneulGwiinOf,
  isBaekho,
  isGoegang,
  threeCombinationSinsalOf,
  wonjinOf,
  yanginOf,
} from './sinsal';
import { twelveStageOf } from './twelve-stages';

const cycle = sexagenaryCycle();

/** 한자 문자열을 글자 배열로 (간지 한자는 모두 BMP 한 글자) */
function charsOf(text: string): string[] {
  return Array.from(text);
}

/** 천간별 천을귀인을 '甲丑未'처럼 지지 순서로 정렬한 문자열로 */
function gwiinLine(stem: Stem): string {
  const branches = [...cheoneulGwiinOf(stem)].sort(
    (a, b) => BRANCHES.indexOf(a) - BRANCHES.indexOf(b),
  );
  return `${stem}${branches.join('')}`;
}

/** 'X:Y' 목록을 [X, Y] 쌍으로 */
function parseMap(text: string): [string, string][] {
  return text.split(' ').map((item) => {
    const [key = '', value = ''] = item.split(':');
    return [key, value];
  });
}

/** 60갑자 가운데 조건을 만족하는 간지 */
function ganjiWhere(predicate: (stem: Stem, branch: Branch) => boolean): string[] {
  return cycle.filter((ganji) => predicate(ganji.stem, ganji.branch)).map(formatGanji);
}

/** 삼합 국의 오행 양간 (예: 수국 → 壬) */
function yangStemOf(element: string): Stem {
  const row = getTableRows('heavenly-stems').find(
    (stem) => stem.element === element && stem.yinYang === 'yang',
  );
  if (row === undefined) throw new Error(`양간을 찾을 수 없습니다: ${element}`);
  return row.stem;
}

/** 천간이 지지에서 12운성의 어떤 단계가 되는 지지 */
function branchAtStage(stem: Stem, stageId: string): Branch {
  const found = BRANCHES.find((branch) => twelveStageOf(stem, branch).id === stageId);
  if (found === undefined) throw new Error(`단계를 찾을 수 없습니다: ${stem} ${stageId}`);
  return found;
}

describe('원문 대조 — 『三命通會』 (DV-D29)', () => {
  it('천을귀인 구결 "甲戊庚牛羊 … 六辛逢馬虎": 甲戊庚은 丑未, 辛은 寅午', () => {
    for (const stem of ['甲', '戊', '庚'] as const) {
      expect(gwiinLine(stem)).toBe(`${stem}丑未`);
    }
    expect(gwiinLine('辛')).toBe('辛寅午');
  });

  it('천을귀인 음귀(後天坤 申起): 甲丑 乙子 丙亥 丁酉 戊未 己申 庚未 辛午 壬巳 (癸는 판독 불가)', () => {
    for (const [stem, branch] of parseMap(
      '甲:丑 乙:子 丙:亥 丁:酉 戊:未 己:申 庚:未 辛:午 壬:巳',
    )) {
      expect(cheoneulGwiinOf(stem as Stem)[1]).toBe(branch);
    }
  });

  it('역마 "申子辰人馬在寅 寅午戌生人馬在申 亥卯未人馬在巳 巳酉丑人馬在亥"', () => {
    for (const [group, horse] of parseMap('申子辰:寅 寅午戌:申 亥卯未:巳 巳酉丑:亥')) {
      for (const branch of charsOf(group)) {
        expect(threeCombinationSinsalOf(branch as Branch).yeokma).toBe(horse);
      }
    }
  });

  it('함지 "寅午戌卯 巳酉丑午 申子辰酉 亥卯未子"', () => {
    for (const [group, pool] of parseMap('寅午戌:卯 巳酉丑:午 申子辰:酉 亥卯未:子')) {
      for (const branch of charsOf(group)) {
        expect(threeCombinationSinsalOf(branch as Branch).dohwa).toBe(pool);
      }
    }
  });

  it('양인 정위: 卯 甲, 辰 乙, 午 丙, 未 丁, 酉 庚, 戌 辛, 子 壬, 丑 癸 / "戊午伏羊刃"', () => {
    const positions = parseMap('甲:卯 乙:辰 丙:午 丁:未 戊:午 庚:酉 辛:戌 壬:子 癸:丑');
    for (const [stem, branch] of positions) {
      expect(yanginOf(stem as Stem, 'all-stems')).toBe(branch);
    }
  });

  it('자평의 설 "陽干有刃 陰干無刃": 기본 변형은 양간에만 양인이 있다', () => {
    const withBlade = STEMS.filter((stem) => yanginOf(stem) !== undefined);
    expect(withBlade).toEqual(['甲', '丙', '戊', '庚', '壬']);
  });

  it('괴강 "此格有四日庚辰壬辰戊戌庚戌"', () => {
    expect(ganjiWhere((stem, branch) => isGoegang({ stem, branch })).sort()).toEqual(
      ['庚辰', '壬辰', '戊戌', '庚戌'].sort(),
    );
  });
});

describe('독립 대조표 — pysaju (DV-D17)·jaeyeonling/saju (DV-D18)', () => {
  it('천을귀인 10간이 두 구현과 같다 (庚은 기본값 丑未)', () => {
    const expected = '甲丑未 乙子申 丙酉亥 丁酉亥 戊丑未 己子申 庚丑未 辛寅午 壬卯巳 癸卯巳';
    expect(STEMS.map(gwiinLine).join(' ')).toBe(expected);
  });

  it('역마·도화·화개 4국이 두 구현과 같다', () => {
    const expected: Record<string, string> = {
      申: '寅酉辰',
      亥: '巳子未',
      寅: '申卯戌',
      巳: '亥午丑',
    };
    for (const [birth, line] of Object.entries(expected)) {
      const sinsal = threeCombinationSinsalOf(birth as Branch);
      expect(`${sinsal.yeokma}${sinsal.dohwa}${sinsal.hwagae}`).toBe(line);
    }
  });

  it('양인: 기본은 양간 5개, pysaju all 옵션은 음간 乙辰 丁未 己未 辛戌 癸丑을 더한다', () => {
    const line = (variant: 'yang-stems' | 'all-stems'): string =>
      STEMS.map((stem) => `${stem}${yanginOf(stem, variant) ?? '-'}`).join(' ');
    expect(line('yang-stems')).toBe('甲卯 乙- 丙午 丁- 戊午 己- 庚酉 辛- 壬子 癸-');
    expect(line('all-stems')).toBe('甲卯 乙辰 丙午 丁未 戊午 己未 庚酉 辛戌 壬子 癸丑');
  });
});

describe('칼럼 대조 — 「괴강과 백호대살」 (SJ-L06)', () => {
  it('괴강은 戊戌·庚辰·庚戌·壬辰, 백호로 든 甲辰·戊辰·丙戌·丁丑은 모두 백호다', () => {
    for (const ganji of ['戊戌', '庚辰', '庚戌', '壬辰']) {
      const [stem, branch] = charsOf(ganji) as [Stem, Branch];
      expect(isGoegang({ stem, branch })).toBe(true);
    }
    for (const ganji of ['甲辰', '戊辰', '丙戌', '丁丑']) {
      const [stem, branch] = charsOf(ganji) as [Stem, Branch];
      expect(isBaekho({ stem, branch })).toBe(true);
    }
  });
});

describe('원문에서 나온 도출 규칙', () => {
  it('역마·도화·화개는 삼합 오행 양간의 12운성 병·목욕·묘이고, 역마는 생지를 충한다 (SJ-P23 초록)', () => {
    for (const group of getTableRows('branch-three-combinations')) {
      const stem = yangStemOf(group.element);
      const [birth] = group.branches;
      const sinsal = threeCombinationSinsalOf(birth);
      expect(sinsal.yeokma).toBe(branchAtStage(stem, 'byeong'));
      expect(sinsal.dohwa).toBe(branchAtStage(stem, 'mogyok'));
      expect(sinsal.hwagae).toBe(branchAtStage(stem, 'myo'));
      expect(branchRelationsOf(birth, sinsal.yeokma)).toContainEqual({ kind: 'clash' });
    }
  });

  it('양인은 건록 바로 다음 지지("羊刃常居祿前一辰")이고, 양간은 제왕과 같다', () => {
    for (const stem of STEMS) {
      const lu = BRANCHES.indexOf(branchAtStage(stem, 'geollok'));
      const next = itemAt(BRANCHES, positiveModulo(lu + 1, BRANCHES.length));
      expect(yanginOf(stem, 'all-stems')).toBe(next);
      const blade = yanginOf(stem);
      if (blade !== undefined) expect(blade).toBe(branchAtStage(stem, 'jewang'));
    }
  });

  it('괴강은 모두 辰(天罡)·戌(河魁)이고 甲은 빠진다 ("獨除甲干")', () => {
    for (const row of getTableRows('sinsal-goegang')) {
      expect(['辰', '戌']).toContain(row.branch);
      expect(row.stem).not.toBe('甲');
    }
  });

  it('백호는 60갑자를 구궁 1~9에 차례로 놓을 때 중궁(5)에 드는 간지다 (SJ-P23 초록)', () => {
    const NINE_PALACES = 9;
    const CENTER_PALACE_INDEX = 4;
    const center = cycle
      .filter((ganji) => ganji.index % NINE_PALACES === CENTER_PALACE_INDEX)
      .map(formatGanji);
    expect(center).toEqual(['戊辰', '丁丑', '丙戌', '乙未', '甲辰', '癸丑', '壬戌']);
    expect(ganjiWhere((stem, branch) => isBaekho({ stem, branch })).sort()).toEqual(
      [...center].sort(),
    );
  });

  it('원진은 T0.8 원진 테이블의 상대 지지이며 대칭이다', () => {
    for (const branch of BRANCHES) {
      const partner = wonjinOf(branch);
      expect(wonjinOf(partner)).toBe(branch);
      expect(branchRelationsOf(branch, partner)).toContainEqual({ kind: 'wonjin' });
    }
  });
});
