/**
 * 해석 조립기 (T5.6): 주제 차례, 같은 뜻 합치기, 문장 수 상한, 보완 문장 위치, 학파 차이 문장,
 * 그리고 고전 명조 250개 + 판정지 명조 24개 × 학파 프로파일 × 두 모드 전수 검사(근거 100%, 금지 표현 0건).
 */
import { listSchoolProfiles } from '@yeoksul/knowledge';
import { checkEvidence, checkSentence, indexRuleCards } from '@yeoksul/knowledge/expression';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { loadClassicalCharts } from '../chart/classical-charts.fixture';
import { q3SheetCases } from '../chart/q3-sheet.fixture';
import { matchRuleCards } from '../chart/rule-match';
import type { FourPillars } from '../types/pillars';

import {
  DETAIL_SCHOOL_TEXT,
  assembleInterpretation,
  splitSentences,
  type InterpretationMode,
  type ProfileFacts,
  type TopicInterpretation,
} from './assemble';
import { profileFactsOf } from './facts';
import { EASY_SENTENCE_LIMIT, TOPIC_TITLES, natalTopicCards } from './topics';

const CARDS = listRuleCards();
const CARD_INDEX = indexRuleCards(CARDS);
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** 분포를 보는 해 (T5.5와 같다): 대운 없이 세운만 */
const YEARS = [2026, 2027].map((year) => ({ year, daeun: null, handover: false }));

const CHARTS: FourPillars[] = [
  ...loadClassicalCharts().charts.values(),
  ...q3SheetCases().map((item) => item.pillars),
];

/** 명조마다 프로파일별 사실 (프로파일 차례는 listSchoolProfiles) */
const CHART_FACTS = CHARTS.map((pillars) =>
  listSchoolProfiles().map((profile) => profileFactsOf(pillars, profile, YEARS)),
);

/** 지금 프로파일을 앞에 두고 나머지를 견줄 프로파일로 */
function profilesWith(facts: readonly ProfileFacts[], current: number) {
  const first = facts[current];
  if (first === undefined) throw new Error('프로파일 없음');
  return [first, ...facts.filter((_, index) => index !== current)] as const;
}

/** 명조 하나를 기본 프로파일로 조립 */
function assemble(index: number, mode: InterpretationMode): TopicInterpretation[] {
  const facts = CHART_FACTS[index];
  if (facts === undefined) throw new Error('명조 없음');
  return assembleInterpretation({ cards: CARDS, profiles: profilesWith(facts, 0), mode });
}

/** 조건을 만족하는 첫 명조 번호 */
function chartWhere(predicate: (topics: TopicInterpretation[]) => boolean): number {
  const index = CHARTS.findIndex((_, chart) => predicate(assemble(chart, 'easy')));
  if (index < 0) throw new Error('조건에 맞는 명조 없음');
  return index;
}

/** 주제 하나 */
function topicOf(
  topics: readonly TopicInterpretation[],
  topic: string,
  year: number | null = null,
) {
  const found = topics.find((item) => item.topic === topic && item.year === year);
  if (found === undefined) throw new Error(`주제 없음: ${topic}`);
  return found;
}

/** 문단에 실린 카드 ID */
function cardIdsIn(topic: TopicInterpretation): string[] {
  return [...new Set(topic.sentences.flatMap((sentence) => sentence.cardIds))];
}

describe('assembleInterpretation — 주제 차례와 문장 근거 (T5.6)', () => {
  it('차례: 성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 올해 운(2026·2027)', () => {
    const topics = assemble(0, 'easy');
    expect(
      topics.map((topic) => `${topic.title}${topic.year === null ? '' : String(topic.year)}`),
    ).toEqual([
      ...['성격', '적성·직업', '재물', '관계', '건강 관리'],
      `${TOPIC_TITLES.year}2026`,
      `${TOPIC_TITLES.year}2027`,
    ]);
  });

  it('문장 나누기: 문장 끝(. ? !) 뒤 공백에서 나눈다', () => {
    expect(splitSentences('첫째예요. 둘째예요?  셋째(日干强，则当扶财).')).toEqual([
      '첫째예요.',
      '둘째예요?',
      '셋째(日干强，则当扶财).',
    ]);
  });

  it('쉬운 모드는 카드 easy, 전문가 모드는 카드 statement를 문장으로 나눠 싣는다', () => {
    const easy = topicOf(assemble(0, 'easy'), 'career');
    const expert = topicOf(assemble(0, 'expert'), 'career');
    const card = CARD_BY_ID.get(easy.sentences[0]?.cardIds[0] ?? '');
    if (card?.then.easy === undefined) throw new Error('적성 카드 없음');
    expect(easy.sentences[0]?.text).toBe(splitSentences(card.then.easy)[0]);
    expect(expert.sentences[0]?.text).toBe(splitSentences(card.then.statement)[0]);
  });
});

describe('같은 뜻 카드 합치기와 보완 문장 (FR-INT-06)', () => {
  it('식상생재 두 카드: wealth-light-output 문장은 빼고 wealth-output-flow 풀이에 ID를 더한다', () => {
    const both = (topics: TopicInterpretation[]) =>
      ['wealth-output-flow', 'wealth-light-output'].every((id) =>
        cardIdsIn(topicOf(topics, 'wealth')).includes(id),
      );
    const wealth = topicOf(assemble(chartWhere(both), 'easy'), 'wealth');
    const light = CARD_BY_ID.get('wealth-light-output');
    const lightTexts = splitSentences(`${light?.then.easy ?? ''} ${light?.then.remedy ?? ''}`);
    expect(wealth.sentences.some((sentence) => lightTexts.includes(sentence.text))).toBe(false);
    const flowReading = wealth.sentences.filter((s) => s.cardIds[0] === 'wealth-output-flow');
    expect(flowReading.every((s) => s.cardIds.includes('wealth-light-output'))).toBe(true);
  });

  it('몰린 오행: 풀이 뒤에 보완 문장, 상담 안내는 한 번만 (T7.5)', () => {
    // T7.5(RV-018)에 빈 오행 카드를 강약 카드로 바꾸며 몰림·치우침·중화가 서로 겹치지 않게 했다
    const crowded = (topics: TopicInterpretation[]) =>
      cardIdsIn(topicOf(topics, 'health')).includes('health-element-crowded');
    const health = topicOf(assemble(chartWhere(crowded), 'easy'), 'health');
    expect(health.sentences.map((s) => `${s.role}:${s.cardIds.join('+')}`)).toEqual([
      'reading:health-element-crowded',
      'remedy:health-element-crowded',
      'remedy:health-element-crowded',
    ]);
    const consult = health.sentences.filter((s) => s.text.includes('의료 전문가'));
    expect(consult).toHaveLength(1);
  });

  it('자세한 풀이는 한 주제 8문장까지, 넘치는 카드는 omittedCardIds로. 원문 요약은 빼지 않는다', () => {
    // 쉬운 문장은 짧아져서(T20.3) 이 표본에는 넘치는 사주가 없다. 상한은 문장이 긴 자세한 풀이로 본다
    const index = CHARTS.findIndex(
      (_, chart) => topicOf(assemble(chart, 'detail'), 'personality').omittedCardIds.length > 0,
    );
    const detail = topicOf(assemble(index, 'detail'), 'personality');
    const expert = topicOf(assemble(index, 'expert'), 'personality');
    expect(detail.sentences.length).toBeLessThanOrEqual(EASY_SENTENCE_LIMIT);
    expect(expert.omittedCardIds).toEqual([]);
    expect(cardIdsIn(expert)).toEqual(expect.arrayContaining([...detail.omittedCardIds]));
  });

  it('둘째 카드부터는 앞을 받는 문장(easyNext)으로 잇고, 자세한 풀이는 그대로 둔다 (T20.3)', () => {
    const index = chartWhere((topics) => {
      const ids = cardIdsIn(topicOf(topics, 'personality'));
      return ids.length === 2 && ids.includes('personality-ten-god-siksang');
    });
    const card = CARD_BY_ID.get('personality-ten-god-siksang');
    const openingOf = (mode: InterpretationMode) =>
      topicOf(assemble(index, mode), 'personality').sentences.find(
        ({ cardIds }) => cardIds[0] === card?.id,
      )?.text;
    expect(openingOf('easy')).toBe(splitSentences(card?.then.easyNext ?? '')[0]);
    expect(openingOf('detail')).toBe(splitSentences(card?.then.detail ?? '')[0]);
  });

  it('10년 운이 바뀐다는 안내는 쉬운 모드에서만 맨 뒤에 둔다 (T20.3)', () => {
    const handedOver = (facts: ProfileFacts): ProfileFacts => ({
      ...facts,
      years: facts.years.map((entry) => ({
        ...entry,
        facts: { ...entry.facts, 'luck.handover': true },
      })),
    });
    const orderOf = (facts: ProfileFacts, mode: InterpretationMode) =>
      assembleInterpretation({ cards: CARDS, profiles: [handedOver(facts)], mode })
        .filter(({ topic }) => topic === 'year')
        .map(cardIdsIn);
    const crowded = CHART_FACTS.flatMap(([facts]) =>
      facts !== undefined && orderOf(facts, 'easy').some((ids) => ids.length > 2) ? [facts] : [],
    );
    expect(crowded.length).toBeGreaterThan(50);
    for (const facts of crowded) {
      for (const ids of orderOf(facts, 'easy')) expect(ids.at(-1)).toBe('year-handover');
      for (const ids of orderOf(facts, 'detail')) expect(ids[0]).toBe('year-handover');
    }
  });
});

/** 적성 카드 조건에 나오는 격국 값 (카드 차례대로) */
function careerGyeokgukValues(): string[] {
  return natalTopicCards(CARDS, 'career').flatMap((card) => {
    const condition = card.when;
    if (!('fact' in condition)) return [];
    const values = Array.isArray(condition.value) ? condition.value : [condition.value];
    return values.filter((value): value is string => typeof value === 'string');
  });
}

describe('학파 차이 문장 (FR-INT-07)', () => {
  const current = CHART_FACTS[0]?.[0];
  if (current === undefined) throw new Error('명조 없음');
  const careerCards = natalTopicCards(CARDS, 'career');
  const currentCareer = matchRuleCards(careerCards, current.natal)[0]?.id;
  const otherValue = careerGyeokgukValues().find(
    (value) =>
      matchRuleCards(careerCards, { ...current.natal, 'chart.gyeokguk': value as never })[0]?.id !==
      currentCareer,
  );
  const changed: ProfileFacts = {
    ...current,
    profileId: 'other',
    profileTitle: '견줄 프로파일',
    natal: { ...current.natal, 'chart.gyeokguk': otherValue as never },
  };
  const run = (profiles: readonly [ProfileFacts, ...ProfileFacts[]], mode: InterpretationMode) =>
    assembleInterpretation({ cards: CARDS, profiles, mode });

  it('다른 프로파일에서 적성 카드가 갈리면 전문가 모드는 갈린 카드를 문장으로 밝힌다 (T5.6)', () => {
    const expert = topicOf(run([current, changed], 'expert'), 'career').sentences.at(-1);
    expect(expert?.text).toMatch(
      /^견줄 프로파일 설정에서는 「.+」 카드가 더 맞고 「.+」 카드는 맞지 않는다\.$/u,
    );
  });

  it('쉬운 모드는 갈린 문장에 표시만 남기고 주제마다 같은 말을 되풀이하지 않는다 (T20.1)', () => {
    const topics = run([current, changed], 'easy');
    expect(topics.flatMap((topic) => topic.sentences).some((s) => s.role === 'school')).toBe(false);
    const readings = topicOf(topics, 'career').sentences.filter((s) => s.role === 'reading');
    expect(readings.length).toBeGreaterThan(0);
    expect(readings.every((sentence) => sentence.schoolDependent)).toBe(true);
    const same = topicOf(run([current], 'easy'), 'career');
    expect(same.sentences.some((sentence) => sentence.schoolDependent)).toBe(false);
  });

  it('자세한 풀이는 같은 카드를 역학 낱말로 적고, 갈리는 주제에 보는 법 안내를 한 번 붙인다 (T8.5 RV-027, T20.1)', () => {
    const [easy, detail] = (['easy', 'detail'] as const).map(
      (mode) => topicOf(run([current, changed], mode), 'career').sentences,
    );
    const cardsOf = (sentences: typeof easy) =>
      new Set(sentences?.filter((s) => s.role !== 'school').flatMap((s) => s.cardIds));
    expect(cardsOf(detail)).toEqual(cardsOf(easy));
    expect(detail?.some(({ text }) => text.includes('격국'))).toBe(true);
    expect(easy?.some(({ text }) => text.includes('격국'))).toBe(false);
    expect(detail?.filter((s) => s.role === 'school').map(({ text }) => text)).toEqual([
      DETAIL_SCHOOL_TEXT,
    ]);
  });

  it('프로파일이 하나뿐이거나 카드가 같으면 학파 차이 문장이 없다', () => {
    for (const topics of [run([current], 'easy'), run([current, current], 'expert')]) {
      const school = topics.flatMap((topic) => topic.sentences).filter((s) => s.role === 'school');
      expect(school).toEqual([]);
    }
  });
});

describe('전수 검사: 명조 274개 × 프로파일 2(차례로 지금 프로파일) × 두 모드 (T5.6 완료 조건)', () => {
  const runs = CHART_FACTS.flatMap((facts) =>
    facts.flatMap((_, current) =>
      (['easy', 'expert'] as const).map((mode) => ({
        mode,
        topics: assembleInterpretation({
          cards: CARDS,
          profiles: profilesWith(facts, current),
          mode,
        }),
      })),
    ),
  );
  const sentences = (run: (typeof runs)[number]) => run.topics.flatMap((topic) => topic.sentences);
  const CARD_TEXTS = new Set(
    CARDS.flatMap((card) =>
      [card.then.easy, card.then.easyNext, card.then.remedy].flatMap((text) =>
        text === undefined ? [] : splitSentences(text),
      ),
    ),
  );

  it('문장 근거 100%: 모든 문장에 카드 ID와 자료 ID가 있고, 없는 카드는 0 (FR-INT-02)', () => {
    expect(runs).toHaveLength(CHARTS.length * listSchoolProfiles().length * 2);
    expect(runs.flatMap((run) => checkEvidence(sentences(run), CARD_INDEX))).toEqual([]);
    const noSource = runs.flatMap(sentences).filter((sentence) => sentence.sourceIds.length === 0);
    expect(noSource).toEqual([]);
  });

  it('금지 표현 0건, 경고 포함 (T5.2): 쉬운 모드는 사용자 문장, 전문가 모드는 전문가 문장으로', () => {
    const texts = new Map<string, 'user' | 'expert'>();
    for (const run of runs) {
      for (const sentence of sentences(run)) {
        texts.set(`${run.mode}|${sentence.text}`, run.mode === 'easy' ? 'user' : 'expert');
      }
    }
    const flagged = [...texts].filter(([key, audience]) => {
      const text = key.slice(key.indexOf('|') + 1);
      return checkSentence(text, audience).length > 0;
    });
    expect(flagged).toEqual([]);
  });

  it("쉬운 모드 문장은 카드의 글 그대로이고 '옛 책'을 끌어오지 않는다 (T18.3)", () => {
    const sentences = runs
      .filter((run) => run.mode === 'easy')
      .flatMap((run) => run.topics.flatMap((topic) => topic.sentences));
    const changed = sentences.filter((s) => s.role !== 'school' && !CARD_TEXTS.has(s.text));
    expect(changed.map((s) => s.text)).toEqual([]);
    expect(sentences.filter((s) => /옛 (?:책|풀이)/u.test(s.text)).map((s) => s.text)).toEqual([]);
  });

  it('약점 풀이 문장 뒤에는 같은 카드의 보완 문장이 있다 (FR-INT-06)', () => {
    const missing = runs.flatMap((run) =>
      run.topics.flatMap((topic) =>
        topic.sentences.flatMap((sentence, index) => {
          const head = CARD_BY_ID.get(sentence.cardIds[0] ?? '');
          if (sentence.role !== 'reading' || head?.then.caution !== true) return [];
          const later = topic.sentences.slice(index + 1);
          const remedied = later.some((s) => s.role === 'remedy' && s.cardIds.includes(head.id));
          return remedied ? [] : [`${topic.title}:${head.id}`];
        }),
      ),
    );
    expect(missing).toEqual([]);
  });

  it('분포: 쉬운 모드 주제별 최대 문장 수, 상한으로 뺀 카드, 빈 주제, 학파 차이 문장, 글자 수', () => {
    const easy = runs.filter((run) => run.mode === 'easy');
    const topicsOf = (topic: string) =>
      easy.flatMap((run) => run.topics.filter((item) => item.topic === topic));
    const summary = Object.fromEntries(
      [...Object.keys(TOPIC_TITLES)].map((topic) => {
        const items = topicsOf(topic);
        return [
          topic,
          {
            maxSentences: Math.max(...items.map((item) => item.sentences.length)),
            empty: items.filter((item) => item.sentences.length === 0).length,
            omitted: items.filter((item) => item.omittedCardIds.length > 0).length,
            school: items.filter((item) => item.sentences.some((s) => s.role === 'school')).length,
          },
        ];
      }),
    );
    const characters = easy.map((run) =>
      sentences(run).reduce((sum, sentence) => sum + sentence.text.length, 0),
    );
    expect({
      ...summary,
      easyCharacters: {
        max: Math.max(...characters),
        mean: Math.round(characters.reduce((sum, value) => sum + value, 0) / characters.length),
      },
    }).toMatchInlineSnapshot(`
      {
        "career": {
          "empty": 0,
          "maxSentences": 2,
          "omitted": 0,
          "school": 0,
        },
        "easyCharacters": {
          "max": 981,
          "mean": 515,
        },
        "health": {
          "empty": 42,
          "maxSentences": 3,
          "omitted": 0,
          "school": 0,
        },
        "personality": {
          "empty": 0,
          "maxSentences": 8,
          "omitted": 0,
          "school": 0,
        },
        "relationship": {
          "empty": 164,
          "maxSentences": 4,
          "omitted": 0,
          "school": 0,
        },
        "wealth": {
          "empty": 112,
          "maxSentences": 3,
          "omitted": 0,
          "school": 0,
        },
        "year": {
          "empty": 282,
          "maxSentences": 8,
          "omitted": 0,
          "school": 0,
        },
      }
    `);
  });
});
