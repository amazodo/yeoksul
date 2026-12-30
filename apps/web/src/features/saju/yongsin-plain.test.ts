/** 강약과 용신을 쉬운 말로 (T17.1): 정한 사주, 정하지 않은 사주, 남반구 */
import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { checkSentence, findHardWords } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { plainYongsinOf, type PlainOptions, type PlainYongsin } from './yongsin-plain';
import { yongsinReportOf, type YongsinReport } from './yongsin-view';

/** 서울에서 태어난 양력 입력 */
function inputOf(year: number, month: number, day: number, hour: number): BirthInput {
  return {
    date: { calendar: 'solar', year, month, day },
    time: { known: true, hour, minute: 30 },
    sex: 'female',
    place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
  };
}

/** 입력의 강약·용신 보고서 */
function reportOf(input: BirthInput): YongsinReport {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error('계산 실패');
  return yongsinReportOf(outcome.result, analyzeChart(outcome.result.pillars));
}

/** 줄 하나 */
function rowOf(plain: PlainYongsin, id: string) {
  return plain.rows.find((row) => row.id === id);
}

/** 전문가 모드와 쉬운 모드의 말 (T20.1) */
const EXPERT: PlainOptions = { southern: false, easy: false };
const EASY: PlainOptions = { southern: false, easy: true };

/** 1980년대의 여러 날: 정한 사주와 정하지 않은 사주가 섞인다 */
const REPORTS = Array.from({ length: 240 }, (_, index) =>
  reportOf(inputOf(1980 + (index % 10), 1 + (index % 12), 1 + (index % 28), index % 24)),
);

describe('강약과 용신의 쉬운 말', () => {
  it('신강 표본: 내 힘은 강한 편, 화·목이 도움이 되고 수·금은 조심할 기운이다', () => {
    const plain = plainYongsinOf(reportOf(inputOf(1990, 5, 15, 14)), EXPERT);
    expect(rowOf(plain, 'strength')?.value).toBe('강한 편');
    expect(rowOf(plain, 'good')?.value).toBe('화(火), 목(木)');
    expect(rowOf(plain, 'care')?.value).toBe('수(水), 금(金)');
    expect(plain.tip).toContain('햇볕');
  });

  it('정하지 않은 사주에는 조심할 기운과 해 볼 일을 적지 않는다', () => {
    const held = REPORTS.filter((item) => item.judgment.yongsin.eokbu.status === 'held');
    expect(held.length).toBeGreaterThan(0);
    for (const report of held) {
      const plain = plainYongsinOf(report, EXPERT);
      expect(plain.rows.map((row) => row.id)).toEqual(['strength', 'good', 'season']);
      expect(plain.tip).toBeNull();
      expect(rowOf(plain, 'good')?.value).toMatch(/\(참고\)$|^하나로 정하기 어려움$/);
    }
  });

  it('모든 말이 표현 검사를 통과하고 사주 용어가 없다', () => {
    const texts = REPORTS.flatMap((report) => {
      const { rows, tip } = plainYongsinOf(report, EXPERT);
      return [...rows.map((row) => `${row.label}: ${row.value}. ${row.text}`), tip ?? ''];
    });
    for (const text of new Set(texts)) {
      expect(checkSentence(text, 'user'), text).toEqual([]);
      expect(text).not.toMatch(/용신|희신|기신|구신|신강|신약|억부|조후/);
    }
  });

  it('계절에 맞는 기운이 조심할 기운과 겹치면 어느 쪽을 먼저 따를지 적는다 (T18.3)', () => {
    const elementsOf = (value = '') =>
      [...value.matchAll(/[木火土金水]/gu)].map(([element]) => element);
    const plains = REPORTS.map((report) => plainYongsinOf(report, EXPERT));
    const overlapped = plains.filter((plain) => {
      const care = elementsOf(rowOf(plain, 'care')?.value);
      return elementsOf(rowOf(plain, 'season')?.value).some((element) => care.includes(element));
    });
    expect(overlapped.length).toBeGreaterThan(0);
    for (const plain of plains) {
      const told = rowOf(plain, 'season')?.text.includes('그쪽을 먼저 따르고') ?? false;
      expect(told).toBe(overlapped.includes(plain));
    }
  });

  it('계절에 맞는 기운은 오행마다 하는 일을 적는다 (T18.3)', () => {
    const plain = plainYongsinOf(reportOf(inputOf(1990, 5, 15, 14)), EXPERT);
    expect(rowOf(plain, 'season')?.text).toMatch(
      /^태어난 달의 날씨에 맞춰 나를 돕는 기운이에요\. 수\(水\)는 메마르지 않게 적시고 흐르게 하는 일을 맡아요\./u,
    );
  });

  it('남반구 출생에는 계절을 어떻게 봤는지 적는다 (RV-015)', () => {
    const report = reportOf(inputOf(1990, 5, 15, 14));
    expect(rowOf(plainYongsinOf(report, { ...EXPERT, southern: true }), 'season')?.text).toContain(
      '남반구',
    );
    expect(rowOf(plainYongsinOf(report, EXPERT), 'season')?.text).not.toContain('남반구');
  });

  it("쉬운 모드는 한자 없이 '불, 나무'로 부르고, 표현 검사를 통과한다 (T20.1)", () => {
    const plain = plainYongsinOf(reportOf(inputOf(1990, 5, 15, 14)), EASY);
    expect(rowOf(plain, 'good')?.value).toBe('불, 나무');
    expect(rowOf(plain, 'good')?.text).toMatch(
      /^가장 필요한 것은 밝히고 드러내는 불의 기운이에요\./u,
    );
    expect(rowOf(plain, 'care')?.value).toBe('물, 쇠');
    for (const report of REPORTS) {
      const { rows, tip } = plainYongsinOf(report, EASY);
      const text = [...rows.flatMap((row) => [row.label, row.value, row.text]), tip ?? ''].join(
        ' ',
      );
      expect(findHardWords(text), text).toEqual([]);
      expect(rows.flatMap((row) => checkSentence(row.text, 'user'))).toEqual([]);
    }
  });

  it('쉬운 모드의 계절 줄은 위의 두 줄에 없는 기운이 있을 때만 있고, 어긋나는 말을 하지 않는다 (T20.1)', () => {
    const plains = REPORTS.map((report) => plainYongsinOf(report, EASY));
    const seasons = plains.filter((plain) => rowOf(plain, 'season') !== undefined);
    expect(seasons.length).toBeGreaterThan(0);
    expect(seasons.length).toBeLessThan(plains.length);
    for (const plain of seasons) {
      const told = `${rowOf(plain, 'good')?.value ?? ''}, ${rowOf(plain, 'care')?.value ?? ''}`;
      const added = rowOf(plain, 'season')?.value.split(', ') ?? [];
      const repeated = added.filter((name) => told.split(', ').includes(name));
      expect(repeated).toEqual([]);
    }
  });
});
