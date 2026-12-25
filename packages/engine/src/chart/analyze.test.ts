import { getSchoolProfile, type ProfileTableVariants } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { analyzeChart, DEFAULT_TABLE_VARIANTS, type ChartAnalysis } from './analyze';

/** '庚午' → 간지 */
function g(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 연·월·일·시 (시 null이면 시각 모름) */
function pillarsOf(year: string, month: string, day: string, hour: string | null): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === null ? null : g(hour) };
}

/** 비교하기 쉬운 요약 */
function summary(analysis: ChartAnalysis) {
  return {
    tenGods: analysis.pillars.map(
      (p) => `${p.position} ${p.stemTenGod ?? '일간'}/${p.branchTenGod} ${p.twelveStage}`,
    ),
    stems: analysis.stemRelations.map(
      (r) => `${r.positions.join('-')} ${r.stems.join('')} ${r.relation.kind}`,
    ),
    branches: analysis.branchRelations.map(
      (r) => `${r.positions.join('-')} ${r.branches.join('')} ${r.relation.kind}`,
    ),
    groups: analysis.branchGroups.map(
      (group) =>
        `${group.kind} ${group.branches.join('')} ${group.element} ${group.positions.join(',')}`,
    ),
    gongmang: analysis.gongmang.map(
      (item) => `${item.basis} ${item.branches.join('')} [${item.positions.join(',')}]`,
    ),
    sinsal: analysis.sinsal.map((s) => `${s.kind} ${s.basis} ${s.positions.join(',')}`),
  };
}

describe('원국 분석 — 손으로 푼 값과 대조 (T1.15)', () => {
  it('1990-05-15 14:30 서울: 庚午 辛巳 庚辰 癸未 (일간 庚 양금)', () => {
    // 십신 SJ-P36·CM-D07, 지장간 현대 보편표(SJ-P18), 12운성 음생양사(庚 장생 巳 순행)
    expect(summary(analyzeChart(pillarsOf('庚午', '辛巳', '庚辰', '癸未')))).toEqual({
      tenGods: [
        'year bigyeon/jeonggwan mogyok', // 庚=비견, 午 정기 丁=정관, 庚→午 목욕
        'month geopjae/pyeongwan jangsaeng', // 辛=겁재, 巳 정기 丙=편관, 庚→巳 장생
        'day 일간/pyeonin yang', // 辰 정기 戊=편인, 庚→辰 양
        'hour sanggwan/jeongin gwandae', // 癸=상관, 未 정기 己=정인, 庚→未 관대
      ],
      stems: [],
      branches: ['year-hour 午未 six-combination'],
      groups: ['directional-combination 巳午未 fire year,month,hour'],
      gongmang: ['day 申酉 []', 'year 戌亥 []'], // 庚辰은 甲戌순, 庚午는 甲子순
      sinsal: [
        'cheoneul-gwiin day hour', // 庚의 천을귀인 丑·未
        'cheoneul-gwiin year hour',
        'goegang pillar day', // 庚辰 괴강
      ],
    });
  });

  it('지장간과 각 십신 (午: 丙·己·丁, 辰: 乙·癸·戊)', () => {
    const analysis = analyzeChart(pillarsOf('庚午', '辛巳', '庚辰', '癸未'));
    const hidden = (index: number) =>
      analysis.pillars[index]?.hiddenStems.map(
        (h) => `${h.stem}${String(h.days)} ${h.role} ${h.tenGod}`,
      );
    expect(hidden(0)).toEqual([
      '丙10 yeogi pyeongwan',
      '己10 junggi jeongin', // 현대 보편표(SJ-P18 표Ⅱ-1)는 午를 10·10·10으로 나눈다
      '丁10 jeonggi jeonggwan',
    ]);
    expect(hidden(2)).toEqual([
      '乙9 yeogi jeongjae',
      '癸3 junggi sanggwan',
      '戊18 jeonggi pyeonin',
    ]);
  });

  it('시각 모름 2024-02-04: 癸卯 乙丑 戊戌 — 시주 없이 세 기둥', () => {
    expect(summary(analyzeChart(pillarsOf('癸卯', '乙丑', '戊戌', null)))).toEqual({
      tenGods: [
        'year jeongjae/jeonggwan mogyok', // 癸=정재, 卯 정기 乙=정관, 戊→卯 목욕(화토동궁)
        'month jeonggwan/geopjae yang', // 乙=정관, 丑 정기 己=겁재, 戊→丑 양
        'day 일간/bigyeon myo', // 戌 정기 戊=비견, 戊→戌 묘
      ],
      stems: ['year-day 癸戊 combination'], // 戊癸 합화
      branches: ['year-day 卯戌 six-combination', 'month-day 丑戌 punishment'],
      groups: [],
      gongmang: ['day 辰巳 []', 'year 辰巳 []'], // 둘 다 甲午순
      sinsal: [
        'cheoneul-gwiin day month', // 戊의 천을귀인 丑·未
        'cheoneul-gwiin year year', // 癸의 천을귀인 卯·巳
        'dohwa day year', // 寅午戌의 도화 卯
        'goegang pillar day', // 戊戌 괴강
      ],
    });
  });

  it('공망·백호·원진·역마가 붙는 경우', () => {
    // 일주 甲子(공망 戌亥), 연지 亥, 시주 戊辰(백호), 일지 子의 원진 未, 子(申子辰)의 역마 寅
    const analysis = analyzeChart(pillarsOf('乙亥', '丙寅', '甲子', '戊辰'));
    const { gongmang, sinsal } = summary(analysis);
    expect(gongmang[0]).toBe('day 戌亥 [year]');
    expect(sinsal).toContain('baekho pillar hour');
    expect(sinsal).toContain('yeokma day month');
    expect(
      analyzeChart(pillarsOf('乙未', '丙寅', '甲子', '戊辰')).sinsal.map((s) => s.kind),
    ).toContain('wonjin');
  });
});

describe('신살 2군 (T2.3, 손 대조)', () => {
  /** '종류 기준 자리 기둥' 줄 */
  function extended(analysis: ChartAnalysis): string[] {
    return analysis.extendedSinsal.map(
      (s) => `${s.kind} ${s.basis} ${s.slot} ${s.positions.join(',')}`,
    );
  }

  it('乙未·丙寅·甲子·戊辰: 일지 子(申子辰)·연지 未(亥卯未)·월지 寅(寅午戌)·일간 甲 기준', () => {
    // 일지 子: 천살 未(연지) / 고진 寅(월지) — 연지 未: 망신 寅(월지)·반안 辰(시지) / 과숙 辰 / 귀문관 寅
    // 월지 寅: 월덕 丙(월간), 천덕 丁(없음) / 일간 甲: 금여 辰(시지), 문창 巳(없음)
    expect(extended(analyzeChart(pillarsOf('乙未', '丙寅', '甲子', '戊辰')))).toEqual([
      'cheonsal day branch year',
      'mangsin year branch month',
      'banan year branch hour',
      'woldeok-gwiin month stem month',
      'gojin day branch month',
      'gwasuk year branch hour',
      'geumyeo day branch hour',
      'gwimungwan year branch month',
    ]);
  });

  it('辛巳·庚子·己丑 (시각 모름): 子월 천덕은 지지 巳, 己丑 일주는 십악대패', () => {
    // 일지 丑(巳酉丑): 지살 巳(연지)·육해 子(월지) — 연지 巳(같은 국): 육해 子(월지)
    // 연간 辛: 문창 子(월지) / 일주 己丑: 십악대패
    expect(extended(analyzeChart(pillarsOf('辛巳', '庚子', '己丑', null)))).toEqual([
      'jisal day branch year',
      'yukhae day branch month',
      'yukhae year branch month',
      'cheondeok-gwiin month branch year',
      'munchang-gwiin year branch month',
      'sibak-daepae pillar pillar day',
    ]);
  });

  it('1군은 그대로다 (2군은 따로 모은다)', () => {
    const analysis = analyzeChart(pillarsOf('乙未', '丙寅', '甲子', '戊辰'));
    expect(analysis.sinsal.every((s) => s.slot !== 'stem')).toBe(true);
    expect(analysis.extendedSinsal.map((s) => s.kind)).not.toContain('yeokma');
  });
});

describe('학파 프로파일의 표 변형 반영 (T2.6)', () => {
  // 乙 일간(음간)에 申·寅·亥·辰: 지장간(申)·12운성(亥)·파(寅亥)·양인(辰)이 표마다 갈린다
  const chart = pillarsOf('庚申', '戊寅', '乙亥', '庚辰');
  const other: ProfileTableVariants = {
    'hidden-stems': 'yeonhae-japyeong',
    'twelve-stages': 'same-birth-death',
    'branch-destructions': 'sammyeong-tonghoe',
    'sinsal-yangin': 'all-stems',
    'yongsin-roles': 'controls-yongsin',
    'eokbu-yongsin': 'officer-first',
    'gyeokguk-selection': 'main-first',
  };
  const hidden = (analysis: ChartAnalysis, position: string) =>
    analysis.pillars
      .find((pillar) => pillar.position === position)
      ?.hiddenStems.map((item) => item.stem)
      .join('');
  const stage = (analysis: ChartAnalysis, position: string) =>
    analysis.pillars.find((pillar) => pillar.position === position)?.twelveStage;
  const destructions = (analysis: ChartAnalysis) =>
    analysis.branchRelations
      .filter((relation) => relation.relation.kind === 'destruction')
      .map((relation) => relation.branches.join(''));
  const yangin = (analysis: ChartAnalysis) =>
    analysis.sinsal.filter((item) => item.kind === 'yangin').flatMap((item) => item.positions);

  it('기본값은 기본 프로파일의 표와 같다', () => {
    expect(DEFAULT_TABLE_VARIANTS).toEqual(getSchoolProfile().tableVariants);
    expect(analyzeChart(chart)).toEqual(analyzeChart(chart, getSchoolProfile().tableVariants));
  });

  it('기본 표: 申 지장간 戊壬庚, 乙의 亥는 사(死), 寅亥 파, 양인 없음(양간만)', () => {
    const analysis = analyzeChart(chart);
    expect(hidden(analysis, 'year')).toBe('戊壬庚');
    expect(stage(analysis, 'day')).toBe('sa');
    expect(destructions(analysis)).toEqual(['寅亥']);
    expect(yangin(analysis)).toEqual([]);
  });

  it('다른 표: 申 지장간 己戊壬庚(연해자평), 乙의 亥는 장생(동생동사), 파 없음(4쌍), 양인 辰(음간 포함)', () => {
    const analysis = analyzeChart(chart, other);
    expect(hidden(analysis, 'year')).toBe('己戊壬庚');
    expect(stage(analysis, 'day')).toBe('jangsaeng');
    expect(destructions(analysis)).toEqual([]);
    expect(yangin(analysis)).toEqual(['hour']);
  });

  it('사령파 프로파일은 지장간 표만 다르다', () => {
    const analysis = analyzeChart(chart, getSchoolProfile('saryeong').tableVariants);
    expect(hidden(analysis, 'year')).toBe('己戊壬庚');
    expect(stage(analysis, 'day')).toBe('sa');
    expect(destructions(analysis)).toEqual(['寅亥']);
  });
});

describe('반합 (T2.2)', () => {
  /** 반합 줄: '자리 지지 오행 왕지' */
  function halves(analysis: ChartAnalysis): string[] {
    return analysis.branchRelations.flatMap((r) =>
      r.relation.kind === 'half-combination'
        ? [
            `${r.positions.join('-')} ${r.branches.join('')} ${r.relation.element} ${r.relation.hasCardinal ? '왕지' : '왕지 없음'}`,
          ]
        : [],
    );
  }

  it('두 글자면 반합, 세 글자가 다 있으면 삼합으로만 본다', () => {
    // 일지 子·시지 辰: 申이 없어 수 반합
    expect(halves(analyzeChart(pillarsOf('乙亥', '丙寅', '甲子', '戊辰')))).toEqual([
      'day-hour 子辰 water 왕지',
    ]);
    // 『淵海子平大全』 「論印綬」 例3: 寅午戌 화 삼합이 갖춰져 반합은 따로 세지 않는다
    const complete = analyzeChart(pillarsOf('甲寅', '庚午', '戊戌', '壬子'));
    expect(halves(complete)).toEqual([]);
    expect(complete.branchGroups.map((group) => group.kind)).toEqual(['three-combination']);
  });

  it('왕지가 없는 쌍도 반합으로 보고 그 사실을 남긴다 (『淵海子平大全』 「論食神」 例1 丑巳)', () => {
    expect(halves(analyzeChart(pillarsOf('己未', '己巳', '丁未', '辛丑')))).toEqual([
      'month-hour 巳丑 metal 왕지 없음',
    ]);
  });
});
