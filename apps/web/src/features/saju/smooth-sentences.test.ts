/**
 * AI가 다듬지 않아도 매끄러운 글인지 (T20.3): 쉬운 모드의 주제별 풀이를 화면에 나오는 그대로(기본 풀이 → 카드 → 줄 → 해 볼 일)
 * 이어 놓고, 같은 말이 되풀이되는 곳을 찾는다. 카드 문장을 고치거나 더하면 이 시험이 겹치는 곳을 알려 준다
 */
import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { interpretationOf } from './interpretation-view';
import { luckContextOf } from './luck-view';
import { topicBaseOf, type TopicBase } from './topic-base';

const NOW = { epochMilliseconds: Date.UTC(2026, 11, 30, 3) };
/** 여러 사주와 해를 고루 지나도록 서로소인 걸음으로 옮겨 가며 고른 사람 수 */
const PEOPLE = 1500;
/** 몸이 불편할 때의 안내는 건강과 해의 운에서 같은 말로 적는다 */
const CARE_NOTICE = '몸이 불편하면 의료 전문가와 상담하세요.';
/** 앞을 받는 말: 이음말로 시작하거나, 다섯 낱말 안에 '~은/는/도'가 있다 */
const LINKED =
  /^(?:다만|여기에|또|그런데|한편|마침|타고난 쇠|이 자리를|가까운 사이를)|^(?:\S+ ){0,4}\S*(?:은|는|도) |성품도|방법도 있어요/u;
/** 한 주제에 한 번만 쓰는 이음말 */
const CONNECTIVES = ['다만', '여기에', '또', '그런데', '한편', '마침'];

/** 화면의 주제 하나: 카드의 문장들과 그 앞뒤의 기본 풀이 */
interface Shown {
  readonly topic: string;
  readonly texts: readonly string[];
  /** 카드가 바뀌는 자리의 첫 문장들 */
  readonly openings: readonly string[];
  readonly base: TopicBase | null;
}

/** index번째 사람의 입력 */
function inputOf(index: number): BirthInput {
  return {
    date: {
      calendar: 'solar',
      year: 1940 + ((index * 7) % 83),
      month: (index % 12) + 1,
      day: ((index * 5) % 28) + 1,
    },
    time: index % 11 === 0 ? { known: false } : { known: true, hour: (index * 5) % 24, minute: 30 },
    sex: index % 2 === 0 ? 'male' : 'female',
    place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
  };
}

/** 그 사람의 쉬운 모드 화면 (해의 운은 사람마다 다른 해) */
function screenOf(index: number): Shown[] {
  const input = inputOf(index);
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  const { result } = outcome;
  const variants = getSchoolProfile(result.options.profileId).tableVariants;
  const context = luckContextOf(result, analyzeChart(result.pillars, variants));
  return interpretationOf(input, result, NOW, 'easy', 2026 + (index % 12)).map(
    ({ topic, year, sentences }) => ({
      topic,
      texts: sentences.map(({ text }) => text),
      openings: sentences
        .filter((s, at) => s.role === 'reading' && s.cardIds[0] !== sentences[at - 1]?.cardIds[0])
        .map(({ text }) => text),
      base: topicBaseOf(context, topic, year, [2026, 2027, 2028]),
    }),
  );
}

/** 글을 문장으로 나눠, 이웃한 낱말 size개씩의 묶음을 모은다 */
function phrasesOf(texts: readonly string[], size: number): string[] {
  return texts
    .flatMap((text) => text.split(/(?<=[.?!])\s+/u))
    .filter((sentence) => sentence !== CARE_NOTICE)
    .flatMap((sentence) => {
      const words = sentence.replace(/[.,·?!]/gu, '').split(' ');
      return words.slice(size - 1).map((_, at) => words.slice(at, at + size).join(' '));
    });
}

/** 기본 풀이의 모든 글 */
function baseTexts({ headline, paragraphs, areas, tip }: TopicBase): string[] {
  return [headline, ...paragraphs, ...areas.map(({ text }) => text), tip];
}

/** 겹친 곳을 한 번씩만 */
function unique(found: readonly string[]): string[] {
  return [...new Set(found)];
}

const SCREENS = Array.from({ length: PEOPLE }, (_, index) => screenOf(index));
const TOPICS = SCREENS.flat();

describe('AI 없이도 매끄러운 글 (T20.3)', () => {
  it('같은 낱말로 끝나는 문장이 잇달아 나오지 않는다', () => {
    const lastWord = (text: string) => text.split(' ').at(-1);
    const found = TOPICS.flatMap(({ texts }) =>
      texts.slice(1).flatMap((text, at) => {
        const before = texts[at] ?? '';
        return lastWord(before) === lastWord(text) ? [`${before} / ${text}`] : [];
      }),
    );
    expect(unique(found)).toEqual([]);
  });

  it('한 주제의 카드 글에 같은 두 낱말이 두 번 나오지 않는다', () => {
    const found = TOPICS.flatMap(({ topic, texts }) => {
      const phrases = phrasesOf(texts, 2);
      return phrases
        .filter((phrase, at) => phrases.indexOf(phrase) !== at)
        .map((phrase) => `${topic}: ${phrase}`);
    });
    expect(unique(found)).toEqual([]);
  });

  it("기본 풀이·나눠 본 줄·해 볼 일이 한 말을 카드가 되풀이하지 않는다 ('~기 쉬워요' 같은 말끝은 뺀다)", () => {
    const ENDING = /(?:쉬워요|좋아요|있어요|돼요|봐요|해예요)$/u;
    const found = TOPICS.flatMap(({ topic, texts, base }) => {
      if (base === null) return [];
      const told = new Set(phrasesOf(baseTexts(base), 2));
      return phrasesOf(texts, 2)
        .filter((phrase) => told.has(phrase) && !ENDING.test(phrase))
        .map((phrase) => `${topic}: ${phrase}`);
    });
    expect(unique(found)).toEqual([]);
  });

  it('한 사람의 다른 주제에서 같은 말을 되풀이하지 않는다 (세 낱말)', () => {
    const found = SCREENS.flatMap((screen) => {
      const seen = new Map<string, string>();
      return screen.flatMap(({ topic, texts }) =>
        phrasesOf(texts, 3).flatMap((phrase) => {
          const before = seen.get(phrase) ?? topic;
          seen.set(phrase, before);
          return before === topic ? [] : [`${before}·${topic}: ${phrase}`];
        }),
      );
    });
    expect(unique(found)).toEqual([]);
  });

  it('카드가 이어질 때는 앞을 받는 말로 시작하고, 첫 낱말이 겹치지 않으며, 이음말은 한 번씩만 쓴다', () => {
    const pairs = TOPICS.flatMap(({ openings }) =>
      openings.slice(1).map((text, at) => [openings[at] ?? '', text] as const),
    );
    expect(pairs.length).toBeGreaterThan(1500);
    expect(unique(pairs.map(([, text]) => text).filter((text) => !LINKED.test(text)))).toEqual([]);
    const firstWord = (text: string) => text.split(' ')[0];
    expect(pairs.filter(([before, text]) => firstWord(before) === firstWord(text))).toEqual([]);
    const repeated = TOPICS.flatMap(({ topic, texts }) =>
      CONNECTIVES.filter((word) => texts.filter((t) => t.startsWith(`${word} `)).length > 1).map(
        (word) => `${topic}: ${word}`,
      ),
    );
    expect(unique(repeated)).toEqual([]);
  });

  it('빈 기운이 둘이어도 건강의 기본 풀이가 같은 틀을 되풀이하지 않는다', () => {
    const texts = TOPICS.flatMap(({ topic, base }) =>
      topic === 'health' && base !== null ? [base.paragraphs.join(' ')] : [],
    );
    expect(texts.filter((text) => text.includes('기운도 없으니')).length).toBeGreaterThan(100);
    expect(texts.filter((text) => text.split('비어 있어서').length > 2)).toEqual([]);
  });
});
