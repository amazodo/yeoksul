/** 결과 이미지의 풀이 네 줄 (T18.7): 화면의 한마디와 같고, 태어난 때와 교운 날짜가 없다 */
import { analyzeChart, calculateSaju, type BirthInput, type UtcInstant } from '@yeoksul/engine';
import { describe, expect, it } from 'vitest';

import { glanceRowsOf } from '../saju/glance';
import { daeunViewOf, luckContextOf } from '../saju/luck-view';
import { momentReadingsOf } from '../saju/moment-luck';
import { topicBaseOf } from '../saju/topic-base';

import { shareLinesOf } from './share-lines';

const NOW: UtcInstant = { epochMilliseconds: Date.UTC(2026, 11, 29, 3) };
const SAMPLE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 결과 화면과 같은 재료 */
function sourceOf(input: BirthInput) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error('계산 실패');
  const luck = luckContextOf(outcome.result, analyzeChart(outcome.result.pillars));
  const view = daeunViewOf(input, NOW);
  return {
    luck,
    timeline: { now: NOW, view, currentYear: 2026 },
    moments: momentReadingsOf(luck, NOW),
  };
}

describe('결과 이미지의 풀이 네 줄', () => {
  it('나는·일할 때는·재물은·지금은의 차례로, 화면의 한마디를 그대로 쓴다', () => {
    const source = sourceOf(SAMPLE);
    const lines = shareLinesOf(source);
    const rows = glanceRowsOf(source);
    expect(lines.map((line) => line.label)).toEqual(['나는', '일할 때는', '재물은', '지금은']);
    expect(lines.map((line) => line.headline)).toEqual([
      rows[0]?.headline,
      topicBaseOf(source.luck, 'career')?.headline,
      topicBaseOf(source.luck, 'wealth')?.headline,
      rows[1]?.headline,
    ]);
  });

  it('연도와 날짜가 없어 태어난 때나 대운이 바뀌는 때를 짐작할 수 없다 (NFR-PRIV-01)', () => {
    for (const year of [1955, 1972, 1990, 2008, 2025]) {
      const lines = shareLinesOf(sourceOf({ ...SAMPLE, date: { ...SAMPLE.date, year } }));
      expect(JSON.stringify(lines)).not.toMatch(/\d/u);
    }
  });
});
