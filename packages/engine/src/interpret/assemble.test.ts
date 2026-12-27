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
  CLASSIC_LEAD,
  CLASSIC_LEAD_AGAIN,
  EASY_SCHOOL_TEXT,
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
      'reading:health-element-crowded',
      'remedy:health-element-crowded',
      'remedy:health-element-crowded',
    ]);
    const consult = health.sentences.filter((s) => s.text.includes('의료 전문가'));
    expect(consult).toHaveLength(1);
  });

  it('쉬운 모드는 한 주제 8문장까지, 넘치는 카드는 omittedCardIds로. 전문가 모드는 빼지 않는다', () => {
    const many = (topics: TopicInterpretation[]) =>
      topicOf(topics, 'personality').omittedCardIds.length > 0;
    const index = chartWhere(many);
    const easy = topicOf(assemble(index, 'easy'), 'personality');
    const expert = topicOf(assemble(index, 'expert'), 'personality');
    expect(easy.sentences.length).toBeLessThanOrEqual(EASY_SENTENCE_LIMIT);
    expect(expert.omittedCardIds).toEqual([]);
    expect(cardIdsIn(expert)).toEqual(expect.arrayContaining([...easy.omittedCardIds]));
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

  it('다른 프로파일에서 적성 카드가 갈리면 갈린 카드 문장에 표시. 쉬운 모드는 본문의 보는 법 안내로 갈음한다 (T7.5 RV-028, T8.5 RV-027)', () => {
    const easy = topicOf(run([current, changed], 'easy'), 'career');
    expect(easy.sentences.filter((sentence) => sentence.role === 'school')).toEqual([]);
    expect(easy.sentences.some((sentence) => sentence.text.includes('사주를 보는 법'))).toBe(true);
    expect(easy.sentences.some((sentence) => sentence.text.includes('학파'))).toBe(false);
    const readings = easy.sentences.filter((sentence) => sentence.role === 'reading');
    expect(readings.every((sentence) => sentence.schoolDependent)).toBe(true);
    const expert = topicOf(run([current, changed], 'expert'), 'career').sentences.at(-1);
    expect(expert?.text).toMatch(
      /^견줄 프로파일 설정에서는 「.+」 카드가 더 맞고 「.+」 카드는 맞지 않는다\.$/u,
    );
  });

  it('본문에 학파 안내가 없는 주제는 쉬운 모드도 문단 끝에 학파 차이 문장을 붙인다', () => {
    const strength =
      current.natal['chart.dayMaster.strength'] === 'balanced' ? 'strong' : 'balanced';
    const other: ProfileFacts = {
      ...changed,
      natal: { ...current.natal, 'chart.dayMaster.strength': strength },
    };
    const notes = run([current, other], 'easy')
      .map((topic) => topic.sentences.at(-1))
      .filter((sentence) => sentence?.role === 'school');
    expect(notes.length).toBeGreaterThan(0);
    for (const note of notes) {
      expect(note?.text).toBe(EASY_SCHOOL_TEXT);
      expect(note?.text).not.toContain('학파');
    }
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
      [card.then.easy, card.then.remedy].flatMap((text) =>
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

  it("쉬운 모드는 한 문단에서 '옛 책은'을 한 번만 쓰고, 뒤의 '옛 풀이로는' 문장도 카드 문장의 꼴이다 (T8.5 RV-028)", () => {
    const easyTopics = runs.filter((run) => run.mode === 'easy').flatMap((run) => run.topics);
    const repeated = easyTopics.filter(
      (topic) => topic.sentences.filter((s) => s.text.startsWith(CLASSIC_LEAD)).length > 1,
    );
    expect(repeated.map((topic) => topic.topic)).toEqual([]);
    const trimmed = easyTopics.flatMap((topic) =>
      topic.sentences.filter((s) => s.role !== 'school' && !CARD_TEXTS.has(s.text)),
    );
    expect(trimmed.length).toBeGreaterThan(0);
    for (const sentence of trimmed) {
      expect(sentence.text.startsWith(CLASSIC_LEAD_AGAIN), sentence.text).toBe(true);
      const original = `${CLASSIC_LEAD}${sentence.text.slice(CLASSIC_LEAD_AGAIN.length)}`;
      expect(CARD_TEXTS.has(original), sentence.text).toBe(true);
    }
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
          "maxSentences": 5,
          "omitted": 0,
          "school": 0,
        },
        "easyCharacters": {
          "max": 1350,
          "mean": 866,
        },
        "health": {
          "empty": 42,
          "maxSentences": 4,
          "omitted": 0,
          "school": 0,
        },
        "personality": {
          "empty": 0,
          "maxSentences": 8,
          "omitted": 80,
          "school": 0,
        },
        "relationship": {
          "empty": 166,
          "maxSentences": 6,
          "omitted": 0,
          "school": 0,
        },
        "wealth": {
          "empty": 58,
          "maxSentences": 7,
          "omitted": 0,
          "school": 0,
        },
        "year": {
          "empty": 282,
          "maxSentences": 8,
          "omitted": 46,
          "school": 0,
        },
      }
    `);
  });
});
