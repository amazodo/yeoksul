import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { checkRuleCardExpressions, checkSentence, EXPRESSION_RULES } from './expression';
import { getIchingRows, listIchingCards } from './iching';
import { listRuleCards } from './rules';
import { ICHING_PLACES, ICHING_SIGN_WORDS, LINE_POSITIONS } from './schema/iching-facts';

const CARDS = listIchingCards();
/** 괘 풀이 카드 */
const HEXAGRAM_CARDS = CARDS.filter((card) => card.then.tags.includes('hexagram'));
/** 고전 인용의 최대 글자 수 */
const MAX_QUOTE_LENGTH = 15;

describe('주역 점 카드 (T12.3)', () => {
  it('76장: 괘 64, 변하는 자리 6, 읽는 법 6', () => {
    const count = (tag: string) => CARDS.filter((card) => card.then.tags.includes(tag)).length;
    expect([count('hexagram'), count('line'), count('method'), CARDS.length]).toEqual([
      64, 6, 6, 76,
    ]);
  });

  it('개인 풀이 카드와 섞이지 않고, 모든 카드에 근거와 쉬운 문장이 있으며 금지 표현이 없다', () => {
    const personal = new Set(listRuleCards().map((card) => card.id));
    for (const card of CARDS) {
      expect(personal.has(card.id), card.id).toBe(false);
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      expect(card.confidence, card.id).toBe('low');
      expect(card.then.easy, card.id).toBeDefined();
    }
    expect(CARDS.flatMap((card) => checkRuleCardExpressions(card, EXPRESSION_RULES))).toEqual([]);
  });

  it('괘 카드의 차례와 이름이 64괘 표와 같고, 해 볼 일이 모두 있으며 되풀이되는 문장이 없다', () => {
    const rows = getIchingRows('hexagrams');
    expect(HEXAGRAM_CARDS.map((card) => card.title)).toEqual(
      rows.map((row) => `${row.korean}(${row.hanja}) — ${row.meaning}`),
    );
    const texts = HEXAGRAM_CARDS.flatMap((card) => [card.then.easy, card.then.remedy]);
    expect(texts).not.toContain(undefined);
    expect(new Set(texts).size).toBe(texts.length);
  });

  it('원문 인용은 15자까지이고, 길흉을 점수로 말하지 않는다', () => {
    for (const card of CARDS) {
      for (const [, quote = ''] of card.then.statement.matchAll(/「([^」]+)」/g)) {
        expect(quote.length, `${card.id} ${quote}`).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
      }
      expect(`${card.then.easy ?? ''}${card.then.remedy ?? ''}`, card.id).not.toMatch(
        /\d+점|대길|대흉|흉한|불길/,
      );
    }
  });
});

/** 원문에서 뽑은 글 (data/reference/iching-text) */
const SOURCE_URL = new URL('../../../data/reference/iching-text/texts.csv', import.meta.url);

describe('괘사와 효사 (T12.5)', () => {
  const texts = getIchingRows('iching-texts');
  const source = new Map<string, { text: string; signs: string }>(
    readFileSync(SOURCE_URL, 'utf8')
      .trim()
      .split('\n')
      .slice(1)
      .map((line) => {
        const [hexagram = '', place = '', text = '', signs = ''] = line.split(',');
        return [`${hexagram} ${place}`, { text, signs }] as const;
      }),
  );

  it('괘마다 괘사와 여섯 효사, 건괘와 곤괘에는 用九·用六이 더 있다', () => {
    const places = (hexagram: number) =>
      texts.filter((row) => row.hexagram === hexagram).map((row) => row.place);
    for (const { number } of getIchingRows('hexagrams')) {
      expect(places(number)).toEqual(
        number <= 2 ? [...ICHING_PLACES] : ['whole', ...LINE_POSITIONS],
      );
    }
    expect(texts).toHaveLength(source.size);
  });

  it('인용은 원문의 한 대목이고 15자까지이며, 길흉의 말은 원문에서 뽑은 것과 같다', () => {
    for (const { hexagram, place, quote, signs, tone } of texts) {
      const key = `${String(hexagram)} ${place}`;
      expect(source.get(key)?.text, key).toContain(quote);
      expect(quote.length, key).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
      expect(source.get(key)?.signs, key).toBe(signs.join(' '));
      // 길흉의 말이 없는 글에만 우리가 갈래를 붙인다
      expect(tone === undefined, key).toBe(signs.length > 0);
    }
  });

  it('효마다 되풀이되지 않는 쉬운 문장이 있고, 한자와 금지 표현이 없다', () => {
    const lines = texts.filter((row) => row.place !== 'whole');
    const sentences = lines.map((row) => row.easy ?? '');
    expect(new Set(sentences).size).toBe(lines.length);
    for (const sentence of sentences) {
      expect(sentence).toMatch(/[가-힣]\.$/);
      expect(sentence).not.toMatch(/[\u4e00-\u9fff]|\d+점|대흉|흉한|불길/);
      expect(checkSentence(sentence), sentence).toEqual([]);
    }
  });

  it('길흉의 말 스물하나에 이름과 뜻이 있다', () => {
    expect(getIchingRows('iching-signs').map((row) => row.word)).toEqual([...ICHING_SIGN_WORDS]);
  });
});
