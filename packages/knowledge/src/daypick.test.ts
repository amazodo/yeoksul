import { describe, expect, it } from 'vitest';

import { getDaypickRows, listDaypickCards } from './daypick';
import { checkRuleCardExpressions, checkSentence, EXPRESSION_RULES } from './expression';
import { listRuleCards } from './rules';
import {
  DAY_DIRECTIONS,
  DAY_GODS,
  DAY_HOURS,
  DAY_ITEMS,
  DAY_OFFICERS,
  DAY_STARS,
} from './schema/daypick-facts';

const CARDS = listDaypickCards();
/** 원문 인용의 최대 글자 수 */
const MAX_QUOTE_LENGTH = 15;

describe('날 고르기 카드 (T13.3)', () => {
  it('54장: 까닭 49, 설명 5', () => {
    const count = (tag: string) => CARDS.filter((card) => card.then.tags.includes(tag)).length;
    expect([count('item'), count('note'), CARDS.length]).toEqual([49, 5, 54]);
  });

  it('개인 풀이 카드와 섞이지 않고, 모든 카드에 근거와 쉬운 문장이 있으며 금지 표현이 없다', () => {
    const personal = new Set(listRuleCards().map((card) => card.id));
    for (const card of CARDS) {
      expect(personal.has(card.id), card.id).toBe(false);
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      expect(card.then.easy, card.id).toBeDefined();
      expect(card.then.easy, card.id).not.toMatch(/[\u4e00-\u9fff]|\d+점|대길|대흉|흉한|불길/u);
    }
    expect(CARDS.flatMap((card) => checkRuleCardExpressions(card, EXPRESSION_RULES))).toEqual([]);
    expect(new Set(CARDS.map((card) => card.then.easy)).size).toBe(CARDS.length);
  });

  it('원문 인용은 15자까지다', () => {
    for (const card of CARDS) {
      const quotes = card.then.statement.match(/[\u4e00-\u9fff]+/gu) ?? [];
      for (const quote of quotes)
        expect(quote.length, card.id).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
    }
  });

  it('표의 차례가 사실 목록과 같고, 신살마다 조건이 있다', () => {
    expect(getDaypickRows('day-officers').map((row) => row.id)).toEqual([...DAY_OFFICERS]);
    const stars = getDaypickRows('day-stars');
    expect(stars.map((row) => row.id)).toEqual([...DAY_STARS]);
    for (const { id, stems, branches, ganji } of stars) {
      expect(
        [stems, branches, ganji].some((cells) => cells !== undefined),
        id,
      ).toBe(true);
    }
  });

  it('할 일의 좋은 까닭마다 풀어 쓴 말이 하나, 꺼리는 까닭마다 조심할 말이 하나 있다 (T13.5)', () => {
    const activities = getDaypickRows('day-activities');
    const words = new Map(getDaypickRows('day-words').map((row) => [row.item, row]));
    expect([...words.keys()].sort()).toEqual([...DAY_ITEMS].sort());
    expect(getDaypickRows('day-wishes').map(({ activity, item }) => `${activity} ${item}`)).toEqual(
      activities.flatMap(({ id, good }) => good.map((item) => `${id} ${item}`)),
    );
    for (const item of activities.flatMap((row) => row.avoid)) {
      expect(words.get(item)?.caution, item).toBeDefined();
    }
    expect(getDaypickRows('day-gods').map((row) => row.id)).toEqual([...DAY_GODS]);
  });

  it('시각과 방향의 표는 사실 목록의 차례이고, 찾는 조건이 하나씩 있다 (T13.6)', () => {
    const hours = getDaypickRows('day-hours');
    expect(hours.map((row) => row.id)).toEqual([...DAY_HOURS]);
    for (const { id, stems, branches, decades } of hours) {
      const kinds = [stems, branches, decades].filter((cells) => cells !== undefined);
      expect(kinds, id).toHaveLength(1);
    }
    const directions = getDaypickRows('day-directions');
    expect(directions.map((row) => row.id)).toEqual([...DAY_DIRECTIONS]);
    for (const { id, years, lunarDays, stems } of directions) {
      const kinds = [years, lunarDays, stems].filter((cells) => cells !== undefined);
      expect(kinds, id).toHaveLength(1);
    }
    for (const { id, bright, hourText } of getDaypickRows('day-gods')) {
      expect(hourText !== undefined, id).toBe(bright);
    }
  });

  it('풀어 쓴 말에 한자와 금지 표현이 없고, 같은 말이 되풀이되지 않는다 (T13.5)', () => {
    const texts = [
      ...getDaypickRows('day-wishes').map((row) => row.text),
      ...getDaypickRows('day-gods').map((row) => row.text),
      ...getDaypickRows('day-gods').flatMap((row) => row.hourText ?? []),
      ...getDaypickRows('day-hours').map((row) => row.text),
      ...getDaypickRows('day-directions').map((row) => row.text),
      ...getDaypickRows('day-officers').map((row) => row.text),
      ...getDaypickRows('day-words').flatMap(({ headline, caution }) => [headline, caution ?? []]),
      ...getDaypickRows('day-activities').flatMap(({ careTip, sonless, weekend, hours }) => [
        careTip,
        sonless ?? [],
        weekend ?? [],
        hours?.label ?? [],
      ]),
    ].flat();
    for (const text of texts) {
      expect(text).not.toMatch(/[\u4e00-\u9fff]/u);
      expect(checkSentence(text), text).toEqual([]);
    }
    expect(new Set(texts).size).toBe(texts.length);
  });
});
