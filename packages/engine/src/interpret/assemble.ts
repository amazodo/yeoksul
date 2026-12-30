/**
 * 해석 조립기 (T5.6, FR-INT-01·02·06·07): 원국·올해 운 사실로 맞은 카드를 주제별 문단으로 묶는 순수 함수.
 * - 주제 순서(FR-INT-01), 같은 뜻 카드 합치기, 쉬운 모드 한 주제 문장 수 상한
 * - 문장마다 카드 ID·자료 ID (FR-INT-02), 약점 풀이 바로 뒤 보완 문장 (FR-INT-06)
 * - 다른 학파 프로파일에서 맞는 카드가 달라지면 그 사실을 문장으로 밝힌다 (FR-INT-07)
 * 이 결과('규칙 원문 해석')가 AI 다듬기(T5.7)의 입력이자, AI가 실패할 때 그대로 보이는 문장이다.
 */
import type { RuleCard, RuleFacts } from '@yeoksul/knowledge';

import { matchRuleCards } from '../chart/rule-match';

import {
  CARD_MERGES,
  CLOSING_CARD_IDS,
  EASY_SENTENCE_LIMIT,
  NATAL_TOPICS,
  TOPIC_TITLES,
  natalTopicCards,
  yearTopicCards,
  type CardMerge,
  type InterpretationTopic,
} from './topics';

/** easy: 쉬운 문장(카드 easy), detail: 역학 낱말을 살린 문장(카드 detail, T20.1), expert: 원문 요약(카드 statement) */
export type InterpretationMode = 'easy' | 'detail' | 'expert';

/** reading 풀이 · remedy 약점 뒤 보완(FR-INT-06) · school 학파 차이(FR-INT-07) */
export type SentenceRole = 'reading' | 'remedy' | 'school';

/** 해석 문장 하나 (FR-INT-02: 카드 ID와 자료 ID를 늘 함께 가진다) */
export interface InterpretationSentence {
  readonly text: string;
  readonly cardIds: readonly string[];
  readonly sourceIds: readonly string[];
  readonly role: SentenceRole;
  /** 이 문장의 카드가 다른 학파 프로파일에서는 맞지 않는다 */
  readonly schoolDependent: boolean;
}

/** 주제 하나의 문단. 맞는 카드가 없으면 sentences가 비어 있다 (화면이 안내를 따로 보인다) */
export interface TopicInterpretation {
  readonly topic: InterpretationTopic;
  readonly title: string;
  /** 올해 운이면 세운 연도, 원국 주제면 null */
  readonly year: number | null;
  readonly sentences: readonly InterpretationSentence[];
  /** 쉬운 모드 문장 수 상한으로 뺀 카드 */
  readonly omittedCardIds: readonly string[];
}

/** 한 해의 올해 운 사실 (엔진 luckFacts에 year를 넘긴 값) */
export interface YearFacts {
  readonly year: number;
  readonly facts: RuleFacts;
}

/** 학파 프로파일 하나로 본 원국 사실과 올해 운 사실 */
export interface ProfileFacts {
  readonly profileId: string;
  readonly profileTitle: string;
  readonly natal: RuleFacts;
  readonly years: readonly YearFacts[];
}

/** 조립 입력. profiles의 첫째가 지금 프로파일이고, 나머지는 학파 차이를 견줄 프로파일이다 */
export interface InterpretationInput {
  readonly cards: readonly RuleCard[];
  readonly profiles: readonly [ProfileFacts, ...ProfileFacts[]];
  readonly mode: InterpretationMode;
}

/** 프로파일 하나에서 본 문단 재료 */
interface ProfileView {
  readonly title: string;
  readonly facts: RuleFacts;
}

/** 문단 하나를 만들 재료: 주제, 주제의 카드, 프로파일마다 사실 (첫째가 지금 프로파일) */
interface TopicRequest {
  readonly topic: InterpretationTopic;
  readonly year: number | null;
  readonly pool: readonly RuleCard[];
  readonly views: readonly [ProfileView, ...ProfileView[]];
}

/** 카드 한 장(과 합친 카드)의 문장 묶음. 풀이와 보완은 떼지 않고 함께 싣거나 함께 뺀다 */
interface SentenceUnit {
  readonly cardIds: readonly string[];
  readonly sentences: readonly InterpretationSentence[];
}

/** 같은 값은 한 번만, 처음 나온 차례대로 */
function unique(values: readonly string[]): string[] {
  return [...new Set(values)];
}

/** 문장 끝(. ? !) 뒤 공백에서 나눈다 */
export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.?!])\s+/u)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);
}

/** 글을 문장으로 나누고, 문장마다 카드 ID·자료 ID를 붙인다 */
function sentencesOf(
  text: string,
  cards: readonly RuleCard[],
  role: SentenceRole,
  dependent: ReadonlySet<string>,
): InterpretationSentence[] {
  const cardIds = unique(cards.map((card) => card.id));
  const sourceIds = unique(cards.flatMap((card) => card.sources.map((source) => source.id)));
  const schoolDependent = cardIds.some((id) => dependent.has(id));
  return splitSentences(text).map((sentence) => ({
    text: sentence,
    cardIds,
    sourceIds,
    role,
    schoolDependent,
  }));
}

/** 모드에 맞는 카드 풀이 글 (자세한 문장이 없으면 쉬운 문장, 그것도 없으면 원문 요약) */
export function readingText({ then }: RuleCard, mode: InterpretationMode): string {
  if (mode === 'expert') return then.statement;
  const easy = then.easy ?? then.statement;
  return mode === 'detail' ? (then.detail ?? easy) : easy;
}

/** 같은 주제의 다른 카드 뒤에 이어질 때의 풀이 글. 쉬운 모드만 앞을 받는 말로 시작한다 (T20.3) */
export function followingText(card: RuleCard, mode: InterpretationMode): string {
  return (mode === 'easy' ? card.then.easyNext : undefined) ?? readingText(card, mode);
}

/** 모드에 맞는 카드 보완 글 (없으면 undefined) */
export function remedyText({ then }: RuleCard, mode: InterpretationMode): string | undefined {
  return mode === 'easy' ? then.remedy : (then.remedyDetail ?? then.remedy);
}

/** 문장 묶음을 만드는 데 쓰는 것: 모드, 학파에 따라 갈리는 카드, 다른 묶음 뒤에 이어지는지 */
interface UnitOptions {
  readonly mode: InterpretationMode;
  readonly dependent: ReadonlySet<string>;
  readonly follows: boolean;
}

/** 카드 한 장과 거기 합친 카드로 문장 묶음을 만든다 (풀이 → 합친 풀이 → 보완) */
function unitOf(
  card: RuleCard,
  merged: readonly { card: RuleCard; part: CardMerge['part'] }[],
  { mode, dependent, follows }: UnitOptions,
): SentenceUnit {
  const absorbedAll = merged.filter((item) => item.part === 'all').map((item) => item.card);
  const absorbedRemedy = merged.filter((item) => item.part === 'remedy').map((item) => item.card);
  const opening = follows ? followingText(card, mode) : readingText(card, mode);
  const reading = [
    ...sentencesOf(opening, [card, ...absorbedAll], 'reading', dependent),
    ...absorbedRemedy.flatMap((other) =>
      sentencesOf(readingText(other, mode), [other], 'reading', dependent),
    ),
  ];
  const remedies = [card, ...absorbedRemedy].filter((item) => item.then.remedy !== undefined);
  const text = remedies[0] === undefined ? undefined : remedyText(remedies[0], mode);
  const remedy = text === undefined ? [] : sentencesOf(text, remedies, 'remedy', dependent);
  return {
    cardIds: unique([card, ...merged.map((item) => item.card)].map((item) => item.id)),
    sentences: [...reading, ...remedy],
  };
}

/** 신뢰도 차례 (높을수록 먼저). 스키마 값을 들여오면 웹 묶음에 zod가 실려 여기 둔다 */
const CONFIDENCE_RANK: Readonly<Record<RuleCard['confidence'], number>> = {
  high: 0,
  medium: 1,
  low: 2,
};

/** 신뢰도 높은 카드부터, 같으면 카드 목록 차례대로 */
function byConfidence(cards: readonly RuleCard[]): RuleCard[] {
  const rank = (card: RuleCard) => CONFIDENCE_RANK[card.confidence];
  return [...cards].sort((left, right) => rank(left) - rank(right));
}

/** 카드를 싣는 차례: 신뢰도 높은 카드부터. 쉬운 모드는 읽는 법을 알리는 카드를 맨 뒤에 둔다 */
function inReadingOrder(cards: readonly RuleCard[], mode: InterpretationMode): RuleCard[] {
  const sorted = byConfidence(cards);
  if (mode !== 'easy') return sorted;
  const closing = sorted.filter(({ id }) => CLOSING_CARD_IDS.includes(id));
  return [...sorted.filter((card) => !closing.includes(card)), ...closing];
}

/** 맞은 카드를 같은 뜻끼리 합쳐 문장 묶음으로 만든다 */
function unitsOf(
  matched: readonly RuleCard[],
  mode: InterpretationMode,
  dependent: ReadonlySet<string>,
): SentenceUnit[] {
  const byId = new Map(matched.map((card) => [card.id, card]));
  const active = CARD_MERGES.filter((merge) => byId.has(merge.keep) && byId.has(merge.absorb));
  const absorbed = new Set(active.map((merge) => merge.absorb));
  const kept = matched.filter((card) => !absorbed.has(card.id));
  return inReadingOrder(kept, mode).map((card, index) => {
    const merged = active
      .filter((merge) => merge.keep === card.id)
      .flatMap((merge) => {
        const other = byId.get(merge.absorb);
        return other === undefined ? [] : [{ card: other, part: merge.part }];
      });
    // 첫 묶음은 늘 싣는다(fitUnits). 그래서 둘째부터는 언제나 앞에 다른 풀이가 있다
    return unitOf(card, merged, { mode, dependent, follows: index > 0 });
  });
}

/** 문장을 더한다. 같은 글의 문장이 이미 있으면 카드 ID·자료 ID만 그 문장에 합친다 */
function addSentence(sentences: InterpretationSentence[], next: InterpretationSentence): void {
  const index = sentences.findIndex((sentence) => sentence.text === next.text);
  const existing = sentences[index];
  if (existing === undefined) {
    sentences.push(next);
    return;
  }
  sentences[index] = {
    ...existing,
    cardIds: unique([...existing.cardIds, ...next.cardIds]),
    sourceIds: unique([...existing.sourceIds, ...next.sourceIds]),
    schoolDependent: existing.schoolDependent || next.schoolDependent,
  };
}

/**
 * 문장 묶음을 차례대로 싣는다. 쉬운 모드는 상한을 넘기는 묶음을 통째로 뺀다 (첫 묶음은 늘 싣는다).
 * 읽는 법을 알리는 카드는 풀이가 많은 해에도 빠지지 않게 상한에 걸지 않는다 (T20.3)
 */
function fitUnits(units: readonly SentenceUnit[], mode: InterpretationMode) {
  const sentences: InterpretationSentence[] = [];
  const omittedCardIds: string[] = [];
  for (const unit of units) {
    const fresh = unit.sentences.filter((item) => !sentences.some((s) => s.text === item.text));
    const over = sentences.length > 0 && sentences.length + fresh.length > EASY_SENTENCE_LIMIT;
    const closing = unit.cardIds.some((id) => CLOSING_CARD_IDS.includes(id));
    if (mode !== 'expert' && over && !closing) {
      omittedCardIds.push(...unit.cardIds);
      continue;
    }
    for (const sentence of unit.sentences) addSentence(sentences, sentence);
  }
  return { sentences, omittedCardIds };
}

/** 카드 제목들을 「」로 묶어 잇는다 */
function titleList(cards: readonly RuleCard[]): string {
  return cards.map((card) => `「${card.title}」`).join('·');
}

/** 전문가 모드 학파 차이 문장: 다른 프로파일에서 더 맞는 카드와 맞지 않는 카드 */
function expertSchoolText(title: string, added: RuleCard[], removed: RuleCard[]): string {
  if (added.length > 0 && removed.length > 0) {
    return `${title} 설정에서는 ${titleList(added)} 카드가 더 맞고 ${titleList(removed)} 카드는 맞지 않는다.`;
  }
  if (added.length > 0) return `${title} 설정에서는 ${titleList(added)} 카드가 더 맞는다.`;
  return `${title} 설정에서는 ${titleList(removed)} 카드가 맞지 않는다.`;
}

/** 지금 프로파일과 다른 프로파일의 카드 차이: 다른 쪽에서 더 맞는 카드, 맞지 않는 카드 */
function profileDiffs(request: TopicRequest, matched: readonly RuleCard[]) {
  const current = new Set(matched.map((card) => card.id));
  const [, ...others] = request.views;
  return others
    .map((view) => {
      const theirs = matchRuleCards(request.pool, view.facts);
      const theirIds = new Set(theirs.map((card) => card.id));
      return {
        title: view.title,
        added: theirs.filter((card) => !current.has(card.id)),
        removed: matched.filter((card) => !theirIds.has(card.id)),
      };
    })
    .filter((diff) => diff.added.length > 0 || diff.removed.length > 0);
}

/** 자세한 풀이(detail)의 학파 차이 문장. 어느 카드인지는 말하지 않는다 (T5.7) */
export const DETAIL_SCHOOL_TEXT =
  '사주를 보는 법(전문가 모드의 계산 설정)에 따라 이 주제의 풀이가 달라질 수 있어요.';

/** 자세한 풀이의 본문이 이미 학파 차이를 알리는지 볼 낱말 */
const TOLD_SCHOOL_WORDS = ['보는 법', '학파'] as const;

/** 학파 차이를 알릴 글과 그 카드: 원문 요약은 설정마다, 자세한 풀이는 본문이 아직 알리지 않았을 때 한 줄로 */
function schoolLines(
  diffs: ReturnType<typeof profileDiffs>,
  mode: InterpretationMode,
  body: readonly InterpretationSentence[],
): { text: string; cards: RuleCard[] }[] {
  const lines = diffs.map(({ title, added, removed }) => ({
    text: expertSchoolText(title, added, removed),
    cards: [...removed, ...added],
  }));
  if (mode === 'expert' || lines.length === 0) return lines;
  const told = body.some(({ text }) => TOLD_SCHOOL_WORDS.some((word) => text.includes(word)));
  return told ? [] : [{ text: DETAIL_SCHOOL_TEXT, cards: lines.flatMap(({ cards }) => cards) }];
}

/**
 * 전문가 모드의 학파 차이 문장 (FR-INT-07). 근거는 프로파일에 따라 갈린 카드다.
 * 쉬운 모드는 주제마다 같은 말을 되풀이하지 않고, 갈린 카드의 문장에 표시(schoolDependent)만 남긴다.
 * 화면은 그 표시를 보고 풀이 끝에 한 번만 알린다 (T20.1)
 */
function schoolSentences(
  diffs: ReturnType<typeof profileDiffs>,
  mode: InterpretationMode,
  body: readonly InterpretationSentence[],
): InterpretationSentence[] {
  if (mode === 'easy') return [];
  const none = new Set<string>();
  return schoolLines(diffs, mode, body)
    .flatMap(({ text, cards }) => sentencesOf(text, cards, 'school', none))
    .map((sentence) => ({ ...sentence, schoolDependent: true }));
}

/** 주제 하나의 문단 */
function topicOf(request: TopicRequest, mode: InterpretationMode): TopicInterpretation {
  const matched = matchRuleCards(request.pool, request.views[0].facts);
  const diffs = profileDiffs(request, matched);
  const dependent = new Set(diffs.flatMap((diff) => diff.removed.map((card) => card.id)));
  const { sentences, omittedCardIds } = fitUnits(unitsOf(matched, mode, dependent), mode);
  return {
    topic: request.topic,
    title: TOPIC_TITLES[request.topic],
    year: request.year,
    sentences: [...sentences, ...schoolSentences(diffs, mode, sentences)],
    omittedCardIds,
  };
}

/** 올해 운 문단 재료: 지금 프로파일의 해마다, 같은 해를 가진 다른 프로파일과 견준다 */
function yearRequests(input: InterpretationInput): TopicRequest[] {
  const [current, ...others] = input.profiles;
  const pool = yearTopicCards(input.cards);
  return current.years.map((entry) => {
    const otherViews = others.flatMap((profile) => {
      const found = profile.years.find((item) => item.year === entry.year);
      return found === undefined ? [] : [{ title: profile.profileTitle, facts: found.facts }];
    });
    return {
      topic: 'year' as const,
      year: entry.year,
      pool,
      views: [{ title: current.profileTitle, facts: entry.facts }, ...otherViews],
    };
  });
}

/**
 * 원국·올해 운 사실로 주제별 문단을 만든다.
 * 차례: 성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 올해 운(해마다, 입력 차례)
 */
export function assembleInterpretation(input: InterpretationInput): TopicInterpretation[] {
  const [current, ...others] = input.profiles;
  const natal = NATAL_TOPICS.map((topic): TopicRequest => ({
    topic,
    year: null,
    pool: natalTopicCards(input.cards, topic),
    views: [
      { title: current.profileTitle, facts: current.natal },
      ...others.map((profile) => ({ title: profile.profileTitle, facts: profile.natal })),
    ],
  }));
  return [...natal, ...yearRequests(input)].map((request) => topicOf(request, input.mode));
}
