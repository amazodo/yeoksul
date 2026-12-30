/**
 * 자미두수의 때의 흐름 (T14.6): 손으로 셈한 사람, 첫 열 해 앞의 아이, 문장의 표현 검사.
 */
import { calculateSaju, type BirthInput, type Sex } from '@yeoksul/engine';
import { getZiweiRows } from '@yeoksul/knowledge/ziwei';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import type { ViewMode } from '@/stores/view-mode-store';

import { ziweiFlowOf } from './ziwei-limits-view';
import { ziweiChartFrom } from './ziwei-view';

/** 음력 2026년의 흐름 */
function flowOf(
  [year, month, day, hour]: readonly [number, number, number, number],
  sex: Sex,
  mode: ViewMode = 'expert',
) {
  const input: BirthInput = {
    date: { calendar: 'solar', year, month, day },
    time: { known: true, hour, minute: 30 },
    place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
    sex,
  };
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  const chart = ziweiChartFrom(outcome.result);
  if (chart === null) throw new Error('명반이 없습니다');
  return ziweiFlowOf({ chart, sex }, 2026, mode);
}

describe('때의 흐름', () => {
  it('1990-05-15 14:30 여자: 토오국 다섯 살부터, 庚년이라 물러나 넷째 열 해는 자녀 자리', () => {
    const flow = flowOf([1990, 5, 15, 14], 'female');
    expect(flow.firstAge).toBe(5);
    expect(flow.now?.label).toBe('35~44세 · 2024~2033년');
    expect(flow.now?.title).toBe('키우고 가르치는 열 해');
    expect(flow.years.map(({ label }) => label)).toEqual([
      '2026년 병오년 · 37세',
      '2027년 정미년 · 38세',
    ]);
    expect(flow.decades.filter(({ isNow }) => isNow).map(({ ages }) => ages)).toEqual(['35~44세']);
    expect(flow.decades.at(-1)?.ages).toBe('85~94세');
  });

  it('쉬운 모드는 간지의 해 이름을 빼고, 별을 쉬운 말로 부른다', () => {
    const { now, years } = flowOf([1990, 5, 15, 14], 'female', 'easy');
    expect(years.map(({ label }) => label)).toEqual(['2026년 · 37세', '2027년 · 38세']);
    expect(now?.text).toContain('햇빛의 별이 머물러');
  });

  it('같은 때에 난 남자는 반대로 나아간다', () => {
    expect(flowOf([1990, 5, 15, 14], 'male').now?.title).toBe('터전을 다지는 열 해');
  });

  it('첫 열 해가 오지 않은 아이는 해마다의 흐름만 나온다', () => {
    const { now, firstAge, years } = flowOf([2025, 10, 9, 10], 'male');
    expect(firstAge).toBeGreaterThan(2);
    expect(now).toBeNull();
    expect(years).toHaveLength(2);
  });

  it('문장에 금지 표현과 한자가 없고, 표의 말이 겹치지 않는다', () => {
    const rows = [
      ...getZiweiRows('ziwei-limits').flatMap(({ title, text, good, care, year }) => [
        ...[title, text, good, care, year],
      ]),
      ...getZiweiRows('ziwei-lights').flatMap(({ bright, dim, decade }) => [
        ...[bright, dim ?? [], decade].flat(),
      ]),
    ];
    expect(new Set(rows).size).toBe(rows.length);
    const texts = new Set(rows);
    for (let index = 0; index < 120; index += 1) {
      const sex = index % 2 === 0 ? 'male' : 'female';
      const birth = [
        1945 + ((index * 7) % 75),
        (index % 12) + 1,
        (index % 27) + 1,
        index % 23,
      ] as const;
      for (const mode of ['easy', 'expert'] as const) {
        const { now, years } = flowOf(birth, sex, mode);
        for (const reading of [now, ...years]) if (reading !== null) texts.add(reading.text);
      }
    }
    for (const text of texts) {
      expect(checkSentence(text), text).toEqual([]);
      expect(text).not.toMatch(/[\u4e00-\u9fff]/u);
    }
  });
});
