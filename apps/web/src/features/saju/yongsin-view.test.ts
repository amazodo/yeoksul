import {
  analyzeChart,
  analyzeStrength,
  calculateSaju,
  eokbuJudgment,
  ganjiAt,
  ganjiIndex,
  type CalculationResult,
  type Ganji,
} from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import {
  contributionRows,
  easySummary,
  eokbuRuleText,
  eokbuSentence,
  gyeokgukNote,
  percentLabel,
  profileRows,
  relationLabel,
  yongsinReportOf,
} from './yongsin-view';

const SEOUL_JONGNO = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;

/** 양력 날짜·시각(서울 종로구)으로 계산한 결과 */
function result(year: number, month: number, day: number, hour: number, minute = 0) {
  const outcome = calculateSaju({
    date: { calendar: 'solar', year, month, day },
    time: { known: true, hour, minute },
    sex: 'female',
    place: SEOUL_JONGNO,
  });
  if (!outcome.ok) throw new Error('계산 실패');
  return outcome.result;
}

/** 강약·용신 보고서 */
function reportOf(calculation: CalculationResult) {
  const variants = getSchoolProfile(calculation.options.profileId).tableVariants;
  return yongsinReportOf(calculation, analyzeChart(calculation.pillars, variants));
}

describe('강약·용신 보고서 (T3.9)', () => {
  it('1990-05-15 14:30 (庚 巳월 신강): 쉬운 모드 요약은 강약, 억부 용신·희신·기신, 조후, 관계 설명 순', () => {
    const report = reportOf(result(1990, 5, 15, 14, 30));
    expect(easySummary(report)).toEqual([
      '일간 庚 금(金)은 신강한 편입니다 (돕는 힘 61%).',
      '억부로 보면 화(火)가 용신, 목(木)이 희신, 수(水)가 기신입니다.',
      '태어난 달의 차고 더움으로 보는 조후 용신은 壬 수(水)입니다.',
      '두 기준의 첫째 답은 다르지만, 힘을 맞추는 기운이 계절을 맞추는 데도 보조로 쓰여요.',
    ]);
    expect(report.relationCard?.id).toBe('yongsin-relation-johu-auxiliary');
    expect(report.relationCard?.sources.length).toBeGreaterThan(0);
  });

  it('오행이 원국 어디에 있는지: 보이는 글자, 지장간, 없음 (T18.3)', () => {
    // 庚午 辛巳 庚辰 癸未: 목은 진과 미의 지장간(乙)에만 있다
    expect(reportOf(result(1990, 5, 15, 14, 30)).places).toEqual({
      wood: 'hidden',
      fire: 'letter',
      earth: 'letter',
      metal: 'letter',
      water: 'letter',
    });
  });

  it('같은 명조를 사령파로 보면 억부 용신이 갈려 비교 표에 표시된다', () => {
    const rows = profileRows(reportOf(result(1990, 5, 15, 14, 30)).comparison);
    expect(rows.map((row) => [row.label, row.differs])).toEqual([
      ['강약', false],
      ['억부 용신', true],
      ['억부·조후', true],
      ['격국', false],
    ]);
    expect(rows[1]?.values).toEqual(['화(火)', '수(水)']);
  });

  it('1985-02-03 12:00 (癸 丑월): 중화는 경계로 두고, 화기(戊癸化火)는 판단 보류와 잠정 용신 (T9.1)', () => {
    const report = reportOf(result(1985, 2, 3, 12));
    const [strength, eokbu] = easySummary(report);
    expect(strength).toContain("'경계'로 둡니다");
    expect(eokbu).toBe(
      '화기 戊癸化火 같은 특수 구조로 보여, 억부 용신은 판단을 보류합니다. 특수 구조가 아니라 힘이 조금 약한 사주로 본다면 금(金)이 잠정 용신입니다.',
    );
    expect(report.judgment.yongsin.relation).toBe('eokbu-held');
  });

  it('1990-03-15 08:30 (己 卯월 경계): 기운 쪽 규칙으로 낸 용신은 잠정이라고 밝힌다 (T7.4)', () => {
    const report = reportOf(result(1990, 3, 15, 8, 30));
    const [strength, eokbu] = easySummary(report);
    expect(strength).toContain("'경계'로 둡니다");
    expect(eokbu).toMatch(/^단정하지는 않지만 조금 기운 쪽을 따라 억부로 보면 .+ 잠정 용신, /);
  });

  it('전문가 모드 억부 규칙 설명 (T8.5 RV-056): 경계면 잠정인 까닭, 가장 센 묶음이 동점이면 고른 순서', () => {
    const provisional = eokbuRuleText(reportOf(result(1990, 3, 15, 8, 30)).judgment.yongsin.eokbu);
    expect(provisional).toMatch(
      /^경계\(중화\)지만 (약한|강한) 쪽으로 조금 기울어 신(약|강) 규칙을 잠정으로 씁니다\. /u,
    );
    expect(eokbuRuleText(reportOf(result(1990, 1, 10, 12)).judgment.yongsin.eokbu)).toBe(
      '신약한데 식상이 가장 세면 인성으로 식상을 누르고 일간을 생한다. 식상·재성의 점수가 같아, 이 서비스가 정한 순서(관성 → 식상 → 재성, 원문에는 없는 약속)에서 앞선 식상을 가장 센 묶음으로 봅니다.',
    );
    // 가장 센 묶음을 보지 않는 행은 동점이어도 순서를 붙이지 않는다
    expect(eokbuRuleText(reportOf(result(1990, 1, 16, 12)).judgment.yongsin.eokbu)).toBe(
      '식상이 없으면 관살로 일간을 누른다 (극제).',
    );
  });

  it('건록격은 녹지가 아닌 비겁 월령도 같은 격으로 묶는다고 밝힌다 (T8.5 RV-056, 「论建禄月劫」)', () => {
    const { gyeokguk } = reportOf(result(1990, 1, 13, 12)).judgment;
    expect(gyeokguk.gyeokguk).toBe('geollok');
    expect(gyeokgukNote(gyeokguk)).toContain('建禄与月劫，可同一格');
    const other = reportOf(result(1990, 3, 15, 8, 30)).judgment.gyeokguk;
    expect(other.gyeokguk).not.toBe('geollok');
    expect(gyeokgukNote(other)).toBe('');
  });

  it('기여 표: 자리·글자·십신 묶음·근거(득령·득지·득세, 뿌리)·점수', () => {
    const rows = contributionRows(reportOf(result(1985, 2, 3, 12)).judgment.strength);
    expect(rows[1]).toEqual({
      where: '연지',
      stem: '癸',
      group: '비겁',
      basis: '득지 · 녹왕 뿌리',
      score: '2.5',
    });
    expect(rows[0]?.basis).toBe('빼는 힘');
  });

  it('전왕은 순세 용신을 흘려보내는 쪽으로 풀어 쓴다 (T8.3 RV-037): 戊 일간 辛未 辛丑 戊辰 壬戌', () => {
    const ganji = (text: string): Ganji =>
      ganjiAt(ganjiIndex(text.charAt(0) as Ganji['stem'], text.charAt(1) as Ganji['branch']) ?? 0);
    const pillars = {
      year: ganji('辛未'),
      month: ganji('辛丑'),
      day: ganji('戊辰'),
      hour: ganji('壬戌'),
    };
    const sentence = eokbuSentence(eokbuJudgment(pillars, analyzeStrength(pillars)));
    expect(sentence).toMatch(
      /^전왕 .+ 같은 특수 구조로 보여, 억누르지 않고 왕한 기운을 흘려보내는 쪽으로 보면 /,
    );
    expect(sentence).toContain('금(金)이 용신');
  });

  it('백분율과 관계 이름', () => {
    expect(percentLabel(0.5625)).toBe('56%');
    expect(relationLabel('conflict')).toBe('억부와 조후가 부딪힌다');
  });
});
