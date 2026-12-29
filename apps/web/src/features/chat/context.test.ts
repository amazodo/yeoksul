import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { refineRequestOf } from '../refine/contract';
import { interpretationOf } from '../saju/interpretation-view';
import { chatContextOf } from './context';

/** e2e 표본과 같은 입력 (1990-05-15 14:30 여, 서울 종로구) */
const INPUT: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};
/** 2026-12-27 12:00 KST */
const NOW = { epochMilliseconds: Date.UTC(2026, 11, 27, 3) };

/** 입력으로 맥락을 만든다 */
function contextOf(input: BirthInput) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error('계산 실패');
  const { result } = outcome;
  const analysis = analyzeChart(
    result.pillars,
    getSchoolProfile(result.options.profileId).tableVariants,
  );
  return { result, context: chatContextOf({ input, result, analysis, now: NOW }) };
}

/** JSON 값의 모든 키 */
function keysOf(value: unknown, keys = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((item) => keysOf(item, keys));
  else if (typeof value === 'object' && value !== null) {
    for (const [key, item] of Object.entries(value)) {
      keys.add(key);
      keysOf(item, keys);
    }
  }
  return keys;
}

describe('상담 맥락 (T8.7, ADR-0005)', () => {
  it('엔진 요약 줄: 원국, 구조, 강약·용신, 두 용신의 관계 카드, 고른 해의 세운과 그해 대운', () => {
    const { context } = contextOf(INPUT);
    expect(context.facts.map((fact) => fact.id)).toEqual([
      'engine.pillars',
      'engine.structure',
      'engine.yongsin',
      'yongsin-relation-johu-auxiliary',
      'engine.luck',
    ]);
    expect(context.facts[0]?.text).toBe(
      '원국(사주 여덟 글자): 연주 庚午, 월주 辛巳, 일주 庚辰, 시주 癸未.',
    );
    expect(context.facts[2]?.text).toContain('억부로 보면 화(火)가 용신');
    expect(context.facts.at(-1)?.text).toBe('2026년 세운은 丙午입니다. 그해 대운은 丁丑입니다.');
  });

  it('주제 풀이는 쉬운 모드 조립 결과 그대로다 (AI 다듬기 요청과 같은 문장·카드 ID)', () => {
    const { result, context } = contextOf(INPUT);
    const topics = interpretationOf(INPUT, result, NOW, 'easy');
    expect(context.topics).toEqual(refineRequestOf(topics)?.topics);
    expect(context.topics.length).toBeGreaterThan(0);
  });

  it('입력값을 싣지 않는다: 생년월일·시각·출생지·경도·성별 (NFR-PRIV-03)', () => {
    const { context } = contextOf(INPUT);
    const json = JSON.stringify(context);
    for (const text of [
      '1990',
      '5월 15일',
      '14:30',
      '14시',
      '오후 2시',
      '종로',
      '126.98',
      'female',
    ]) {
      expect(json).not.toContain(text);
    }
    expect(keysOf(context)).toEqual(
      new Set(['facts', 'id', 'text', 'topics', 'topic', 'sentences', 'cardIds']),
    );
  });

  it('시각을 모르면 시주를 비운다고 적는다', () => {
    const { context } = contextOf({ ...INPUT, time: { known: false } });
    expect(context.facts[0]?.text).toBe(
      '원국(사주 여덟 글자): 연주 庚午, 월주 辛巳, 일주 庚辰, 시주는 태어난 시각을 몰라 비워 둡니다.',
    );
  });
});
