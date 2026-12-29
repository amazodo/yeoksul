import { Remedy } from '@/components/fortune/remedy';
import type { DisplayTopic } from '@/features/refine/display';
import {
  emptyTopicNote,
  evidenceCardsOf,
  topicHeadingOf,
  topicLabelOf,
  YEAR_TOPIC_HINT,
  type EvidenceCard,
} from '@/features/saju/interpretation-view';
import { paragraphTermsOf } from '@/features/saju/paragraph-terms';
import type { TopicBase } from '@/features/saju/topic-base';
import { readingModeOf } from '@/lib/feature-flags';
import { webfontText } from '@/lib/hanja-forms';
import type { ViewMode } from '@/stores/view-mode-store';

import { EvidenceOnly } from './evidence-only';
import { AreaList, ReadingLead } from './reading-texts';

/** 문단 글의 출처 안내 (FR-INT-04: AI는 규칙 문장만 다듬는다) */
function sourceNote(topic: DisplayTopic): string {
  return topic.source === 'ai'
    ? '이 문단은 아래 규칙 카드의 문장을 AI가 읽기 쉽게 다듬은 글이에요. 자동 검사를 통과한 글만 보여요.'
    : '이 문단은 아래 규칙 카드의 문장을 그대로 이은 글이에요.';
}

/** 근거 카드 목록: 카드 제목과 옛 책 자료 (전문가 모드는 카드 ID까지, AI 상담 답도 같이 쓴다) */
export function EvidenceList({
  cards,
  showIds,
}: {
  cards: readonly EvidenceCard[];
  showIds: boolean;
}) {
  return (
    <ul className="space-y-1 text-xs leading-relaxed" aria-label="근거 카드">
      {cards.map((card) => (
        <li key={card.id} className="break-words" data-evidence-card={card.id}>
          <span className="font-semibold">{webfontText(card.title)}</span>
          {showIds && <span className="ml-1 font-mono text-muted-foreground">{card.id}</span>}
          <span className="block text-muted-foreground">근거: {webfontText(card.citations)}</span>
        </li>
      ))}
    </ul>
  );
}

/** 쉬운 모드 문단에 나온 낱말의 풀이 (접어 둠, T8.5 RV-027·054). 궁합 풀이도 같이 쓴다 */
export function ParagraphTerms({ text }: { text: string }) {
  const terms = paragraphTermsOf(text);
  if (terms.length === 0) return null;
  return (
    <details className="text-xs open:basis-full" data-terms>
      <summary className="cursor-pointer text-muted-foreground">
        낱말 풀이 ({terms.length}개)
      </summary>
      <dl className="space-y-1 pt-1.5 leading-relaxed">
        {terms.map((entry) => (
          <div key={entry.id} data-term={entry.id}>
            <dt className="inline font-semibold">{entry.term}</dt>{' '}
            <dd className="inline">{entry.easy}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

/** 쉬운 모드 문단의 접어 둔 근거: 카드 제목과 옛 책 자료, 줄인 카드 수 */
function EasyEvidence({ topic }: { topic: DisplayTopic }) {
  const cards = evidenceCardsOf(topic.sentences.flatMap((sentence) => sentence.cardIds));
  const omitted = topic.omittedCardIds.length;
  return (
    <details className="text-xs open:basis-full" data-evidence>
      <summary className="cursor-pointer text-muted-foreground">
        근거 보기 (카드 {cards.length}장)
      </summary>
      <div className="space-y-1.5 pt-1.5">
        <p className="text-muted-foreground">{sourceNote(topic)}</p>
        <EvidenceList cards={cards} showIds={false} />
        {omitted > 0 && (
          <p className="text-muted-foreground" data-omitted>
            문장 수를 줄이느라 카드 {omitted}장의 풀이는 뺐어요. 전문가 모드에서 모두 볼 수 있어요.
          </p>
        )}
      </div>
    </details>
  );
}

/** 쉬운 모드: 문단 하나와 접어 둔 '낱말 풀이' (근거는 숨겨 둔다, T17.1) */
function EasyTopic({ topic }: { topic: DisplayTopic }) {
  const text = topic.sentences.map((sentence) => sentence.text).join(' ');
  return (
    <>
      <p className="text-pretty">{webfontText(text)}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        <ParagraphTerms text={text} />
        <EvidenceOnly>
          <EasyEvidence topic={topic} />
        </EvidenceOnly>
      </div>
    </>
  );
}

/** 전문가 모드의 문장 한 줄. 카드 ID·자료 ID는 숨겨 둔다 (T17.1) */
function ExpertSentence({ sentence }: { sentence: DisplayTopic['sentences'][number] }) {
  return (
    <li data-sentence>
      {webfontText(sentence.text)}
      {sentence.schoolDependent && (
        <span
          className="ml-1 inline-block rounded border px-1 text-xs whitespace-nowrap"
          data-school-dependent
        >
          학파에 따라 다름
        </span>
      )}
      <EvidenceOnly>
        <span className="block text-xs break-words text-muted-foreground">
          카드 {sentence.cardIds.join(', ')} · 자료 {sentence.sourceIds.join(', ')}
        </span>
      </EvidenceOnly>
    </li>
  );
}

/** 전문가 모드: 규칙 카드의 문장을 줄마다. 근거 카드는 숨겨 둔다 (T17.1) */
function ExpertTopic({ topic, label }: { topic: DisplayTopic; label: string }) {
  const cards = evidenceCardsOf(topic.sentences.flatMap((sentence) => sentence.cardIds));
  return (
    <>
      <ol className="space-y-2" aria-label={`${label} 문장`}>
        {topic.sentences.map((sentence) => (
          <ExpertSentence key={sentence.text} sentence={sentence} />
        ))}
      </ol>
      <EvidenceOnly>
        <div className="space-y-1" data-evidence>
          <p className="text-xs font-semibold">근거 카드</p>
          <EvidenceList cards={cards} showIds />
        </div>
      </EvidenceOnly>
    </>
  );
}

/** 운 문단 아래: 해는 '운의 흐름'에서 바꾼다 (T6.2) */
function YearHint() {
  return (
    <p className="text-xs text-muted-foreground">
      {YEAR_TOPIC_HINT}{' '}
      <a href="#seun-title" className="tap-area inline-block underline underline-offset-2">
        해 바꾸기
      </a>
    </p>
  );
}

/** 규칙 카드로 조립한 풀이. 맞는 카드가 없으면 아무것도 없다 */
function CardTopic(props: { topic: DisplayTopic; mode: ViewMode; label: string }) {
  const { topic, mode, label } = props;
  if (topic.sentences.length === 0) return null;
  return mode === 'easy' ? (
    <EasyTopic topic={topic} />
  ) : (
    <ExpertTopic topic={topic} label={label} />
  );
}

/**
 * 주제의 글 (T17.5): 어느 사주에나 있는 기본 풀이 → 규칙 카드의 풀이 → 나눠 본 줄(일·돈·사람, 맞는 일·옮길 때) → 해 볼 일.
 * 기본 풀이가 없는 주제(성격)는 규칙 카드의 풀이만 둔다
 */
function TopicBody(props: {
  topic: DisplayTopic;
  base: TopicBase | null;
  mode: ViewMode;
  label: string;
}) {
  const { topic, base, mode, label } = props;
  if (base === null && topic.sentences.length === 0) {
    return <p className="text-muted-foreground">{emptyTopicNote(label)}</p>;
  }
  return (
    <>
      {base !== null && <ReadingLead headline={base.headline} paragraphs={base.paragraphs} />}
      <CardTopic topic={topic} mode={mode} label={label} />
      {base !== null && <AreaList areas={base.areas} />}
      {base !== null && <Remedy text={base.tip} />}
    </>
  );
}

/**
 * 주제 하나. 운 문단의 제목은 '올해'라고 부를 해면 '올해 운 (2026년)', 다른 해면 '2027년 운' (T6.2, saju-year.ts).
 * 같은 주제가 둘 나오면 제목과 id를 넘긴다 (named): 궁합의 두 사람(T10.5), 고른 해와 다음 해(T18.5)
 */
export function InterpretationTopic(props: {
  topic: DisplayTopic;
  base: TopicBase | null;
  mode: ViewMode;
  thisYear: number | null;
  /** 제목 아래의 안내 (언제부터, 언제까지의 운인지) */
  note?: string | null;
  named?: { readonly id: string; readonly heading: string } | undefined;
}) {
  const { topic, base, thisYear, note = null, named } = props;
  const headingId = named?.id ?? `interpretation-${topic.topic}`;
  const label = named?.heading ?? topicLabelOf(topic, thisYear);
  return (
    <article
      aria-labelledby={headingId}
      className="space-y-2"
      data-topic={topic.topic}
      data-year={topic.year ?? undefined}
      data-source={topic.source}
      data-empty={base === null && topic.sentences.length === 0 ? '' : undefined}
    >
      <h3 id={headingId} className="text-lg font-semibold">
        {named?.heading ?? topicHeadingOf(topic, thisYear)}
      </h3>
      {note !== null && <p className="text-sm text-muted-foreground">{note}</p>}
      <TopicBody topic={topic} base={base} mode={readingModeOf(props.mode)} label={label} />
      {topic.topic === 'year' && named === undefined && <YearHint />}
    </article>
  );
}
