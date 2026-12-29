import { describe, expect, it } from 'vitest';

import { checkSentence } from './expression';
import {
  LUCK_AREAS,
  LUCK_MEETINGS,
  LUCK_NEXTS,
  LUCK_PLACES,
  LUCK_PAIR_SPANS,
  LUCK_SPANS,
  LUCK_SPLITS,
  LUCK_TONES,
  TEN_GOD_GROUPS,
  TEN_GODS,
  TWELVE_STAGES,
} from './index';
import { getLuckRows } from './luck';

/** 두 이름의 모든 짝 ('첫째 둘째') */
function pairsOf(first: readonly string[], second: readonly string[]): string[] {
  return first.flatMap((a) => second.map((b) => `${a} ${b}`)).sort();
}

describe('오늘·이번 달·한 해의 운 표 (T17.2, T17.5)', () => {
  it('십신·느낌·갈림·자리·만남·일·돈·사람마다 말이 빠짐없이 하나씩 있다', () => {
    expect(
      getLuckRows('luck-gods')
        .map((row) => `${row.god} ${row.span}`)
        .sort(),
    ).toEqual(pairsOf(TEN_GODS, LUCK_SPANS));
    expect(
      getLuckRows('luck-tones')
        .map((row) => `${row.group} ${row.tone} ${row.span}`)
        .sort(),
    ).toEqual(pairsOf(pairsOf(TEN_GOD_GROUPS, LUCK_TONES), LUCK_SPANS));
    // 하루의 해 볼 일은 십신마다 따로 두어, 이틀 이어서 같은 일이 나오지 않는다 (T18.9)
    expect(
      getLuckRows('luck-day-tips')
        .map((row) => `${row.god} ${row.tone}`)
        .sort(),
    ).toEqual(pairsOf(TEN_GODS, LUCK_TONES));
    const toneRows = getLuckRows('luck-tones');
    expect(toneRows.every((row) => (row.tip === undefined) === (row.span === 'day'))).toBe(true);
    expect(
      getLuckRows('luck-splits')
        .map((row) => `${row.split} ${row.span}`)
        .sort(),
    ).toEqual(pairsOf(LUCK_SPLITS, LUCK_SPANS));
    expect(
      getLuckRows('luck-pairs')
        .map((row) => `${row.front} ${row.back} ${row.span}`)
        .sort(),
    ).toEqual(pairsOf(pairsOf(LUCK_TONES, LUCK_TONES), LUCK_PAIR_SPANS));
    expect(
      getLuckRows('luck-now')
        .map((row) => `${row.now} ${row.next}`)
        .sort(),
    ).toEqual(pairsOf(LUCK_TONES, LUCK_NEXTS));
  });

  it.each(LUCK_SPANS)('자리와 만남의 말이 길이마다 빠짐없이 하나씩 있다: %s', (span) => {
    const stages = getLuckRows('luck-stages').filter((row) => row.spans.includes(span));
    expect(stages.map((row) => row.stage)).toEqual([...TWELVE_STAGES]);
    const meetings = getLuckRows('luck-meetings').filter((row) => row.spans.includes(span));
    expect(meetings.map((row) => `${row.meeting} ${row.place}`).sort()).toEqual(
      pairsOf(LUCK_MEETINGS, LUCK_PLACES),
    );
    // 하루는 짧아서 일·돈·사람으로 나누지 않는다
    const areas = getLuckRows('luck-areas').filter((row) => row.spans.includes(span));
    expect(areas.map((row) => `${row.group} ${row.area}`).sort()).toEqual(
      span === 'day' ? [] : pairsOf(TEN_GOD_GROUPS, LUCK_AREAS),
    );
  });

  it('내 힘이 강하다고 넘겨짚지 않는다: 힘이 약한 사람에게도 나오는 말이다 (T18.3)', () => {
    const texts = getLuckRows('luck-tones').map((row) => row.text);
    expect(texts.filter((text) => /이미 (?:강한|넉넉한)/u.test(text))).toEqual([]);
  });

  it('말에 한자·사주 용어·금지 표현이 없고, 같은 말이 되풀이되지 않는다', () => {
    const texts = [
      ...getLuckRows('luck-gods').flatMap((row) => [row.headline, row.text]),
      ...getLuckRows('luck-tones').flatMap((row) => [row.text, row.tip ?? []].flat()),
      ...getLuckRows('luck-day-tips').map((row) => row.text),
      ...getLuckRows('luck-splits').map((row) => row.text),
      ...getLuckRows('luck-pairs').map((row) => row.text),
      ...getLuckRows('luck-now').flatMap((row) => [row.headline, row.text]),
      ...getLuckRows('luck-stages').map((row) => row.text),
      ...getLuckRows('luck-meetings').map((row) => row.text),
      ...getLuckRows('luck-areas').map((row) => row.text),
    ];
    for (const text of texts) {
      expect(text).not.toMatch(/[\u4e00-\u9fff]/u);
      expect(text).not.toMatch(/용신|희신|기신|일간|일지|월지|십신|비겁|식상|재성|관성|인성/u);
      expect(checkSentence(text), text).toEqual([]);
    }
    expect(new Set(texts).size).toBe(texts.length);
  });
});
