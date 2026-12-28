'use client';

import { analyzeChart, type BirthInput, type CalculationResult } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { useEffect, useRef, useState, type SyntheticEvent } from 'react';

import { ScreenSection } from '@/components/layout/screen-section';
import { Button } from '@/components/ui/button';
import { chatContextOf } from '@/features/chat/context';
import {
  CHAT_LIMITS,
  CHAT_NOTICES,
  type ChatNotice,
  type ChatSentence,
} from '@/features/chat/contract';
import {
  CHAT_FAILURE_TEXT,
  ENGINE_SOURCE_LABELS,
  type ChatEntry,
} from '@/features/chat/conversation';
import { retryHintOf } from '@/features/chat/question';
import { useChatConversation, type ChatConversation } from '@/features/chat/use-chat';
import { evidenceCardsOf } from '@/features/saju/interpretation-view';
import type { LuckTimeline } from '@/features/saju/use-luck-timeline';
import { webfontText } from '@/lib/hanja-forms';
import { useCalcSettingsStore } from '@/stores/calc-settings-store';
import type { ViewMode } from '@/stores/view-mode-store';

import { EvidenceList } from './interpretation-topic';

/** 질문 칸 id */
const QUESTION_ID = 'chat-question';

/** 안내: 무엇으로 답하는지, 무엇을 보내는지 (NFR-PRIV-03), 면책 */
function ChatHead() {
  return (
    <div className="space-y-1.5">
      <p className="text-xs leading-relaxed text-muted-foreground">
        위 풀이에 대해 물어보면 AI가 이 화면의 풀이와 근거로만 답해요. 사주를 새로 계산하지 않고, 답
        문장마다 근거를 붙여요. 재미로 참고하고, 몸·법률·돈이 걸린 일은 전문가와 상담하세요.
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        질문과 이 대화의 앞 질문·답, 이 화면의 풀이 문장, 계산 결과(사주 여덟 글자, 강약·용신, 고른
        해의 운)를 AI(Anthropic Claude)에 보내요. 생년월일시·출생지·성별은 보내지 않지만, 여덟
        글자로 태어난 때를 대략 짐작할 수는 있어요. 코도사는 대화를 저장하지 않아 새로 고치면
        지워져요. Anthropic은 받은 글과 답을 최대 30일 보관한 뒤 지워요(안전 검사에 걸리거나 법에
        따라 필요하면 더 오래 보관해요).
      </p>
    </div>
  );
}

/** 문장 하나의 근거 이름: 계산 결과 또는 카드 제목 (전문가 모드는 ID까지) */
function sourceLabelOf(id: string, mode: ViewMode): string {
  const engine = ENGINE_SOURCE_LABELS[id];
  const label = engine ?? webfontText(evidenceCardsOf([id])[0]?.title ?? id);
  return mode === 'expert' && engine === undefined ? `${label} (${id})` : label;
}

/** 답의 근거 카드: 쉬운 모드는 접고 전문가 모드는 펼친다 (주제별 풀이와 같다, FR-INT-03) */
function AnswerEvidence({
  sentences,
  mode,
}: {
  sentences: readonly ChatSentence[];
  mode: ViewMode;
}) {
  const cards = evidenceCardsOf(sentences.flatMap((sentence) => sentence.sourceIds));
  if (cards.length === 0) return null;
  if (mode === 'expert') {
    return (
      <div className="space-y-1" data-evidence>
        <p className="text-xs font-semibold">근거 카드</p>
        <EvidenceList cards={cards} showIds />
      </div>
    );
  }
  return (
    <details className="text-xs" data-evidence>
      <summary className="cursor-pointer text-muted-foreground">
        근거 카드 보기 ({cards.length}장)
      </summary>
      <div className="pt-1.5">
        <EvidenceList cards={cards} showIds={false} />
      </div>
    </details>
  );
}

/** 검사를 통과한 답: 문장마다 근거 (FR-CHAT-03) */
function AnswerBody({ sentences, mode }: { sentences: readonly ChatSentence[]; mode: ViewMode }) {
  return (
    <>
      <ol className="space-y-1.5 text-sm leading-relaxed" aria-label="답과 근거">
        {sentences.map((sentence, index) => (
          <li key={`${String(index)}:${sentence.text}`} data-chat-sentence>
            {webfontText(sentence.text)}
            <span className="block text-xs break-words text-muted-foreground" data-chat-sources>
              근거: {sentence.sourceIds.map((id) => sourceLabelOf(id, mode)).join(' · ')}
            </span>
          </li>
        ))}
      </ol>
      <AnswerEvidence sentences={sentences} mode={mode} />
      <p className="text-xs text-muted-foreground">
        AI가 이 화면의 풀이로 쓴 답이에요. 자동 검사를 통과한 답만 보여요.
      </p>
    </>
  );
}

/** 질문 하나의 결과: 기다림, 답, 고정 안내, 장애 안내 */
function EntryBody({ entry, mode }: { entry: ChatEntry; mode: ViewMode }) {
  switch (entry.state) {
    case 'pending':
      return <p className="text-sm text-muted-foreground">답을 쓰고 있어요…</p>;
    case 'answer':
      return <AnswerBody sentences={entry.sentences} mode={mode} />;
    case 'notice':
      return (
        <p className="text-sm" data-chat-notice={entry.notice}>
          {CHAT_NOTICES[entry.notice]}
        </p>
      );
    case 'failure':
      return (
        <p className="text-sm text-destructive" data-chat-failure={entry.reason}>
          {CHAT_FAILURE_TEXT[entry.reason]}
        </p>
      );
  }
}

/** 대화 기록 (질문·답 글은 React 텍스트로만 넣는다, T8.6 CSP) */
function ChatLog({ chat, mode }: { chat: ChatConversation; mode: ViewMode }) {
  return (
    <div aria-live="polite" className="space-y-3">
      {chat.restarted && (
        <p className="text-xs text-muted-foreground" data-chat-restarted>
          고른 해나 계산 설정이 바뀌어 대화를 새로 시작했어요.
        </p>
      )}
      {chat.entries.length > 0 && (
        <ol className="space-y-3" aria-label="상담 대화">
          {chat.entries.map((entry) => (
            <li
              key={entry.id}
              className="space-y-1.5 rounded-md border p-3"
              data-chat-entry={entry.state}
            >
              <p className="text-sm font-medium break-words">
                <span className="text-muted-foreground">질문 </span>
                {entry.question}
              </p>
              <EntryBody entry={entry} mode={mode} />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** 질문 칸 아래 줄: 글자 수와 남은 질문 수, 묻기 단추 */
function FormFooter({
  chat,
  length,
  empty,
}: {
  chat: ChatConversation;
  length: number;
  empty: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <p id={`${QUESTION_ID}-help`} className="text-xs text-muted-foreground">
        {length}/{CHAT_LIMITS.questionChars}자 · 남은 질문 {chat.remaining}개
      </p>
      <Button type="submit" size="sm" disabled={chat.pending || chat.remaining === 0 || empty}>
        묻기
      </Button>
    </div>
  );
}

/** 질문 글 칸 (Input과 같은 모양) */
function QuestionInput(props: {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <textarea
      id={QUESTION_ID}
      value={props.value}
      onChange={(event) => {
        props.onChange(event.target.value);
      }}
      rows={3}
      disabled={props.disabled}
      placeholder="예: 올해 운에서 마음 쓸 점은 뭔가요?"
      aria-describedby={`${QUESTION_ID}-help`}
      className="block w-full rounded-md border border-input bg-card px-3 py-2 text-base outline-none placeholder:text-muted-foreground/85 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
    />
  );
}

/** 보내기 전 검사에 막힌 질문: 까닭, 다시 묻는 방법, 몇 번째 막힘인지 */
interface BlockedQuestion {
  readonly issue: ChatNotice;
  readonly hint: string | null;
  readonly attempt: number;
}

/**
 * 막힌 질문 안내. 묻기를 눌러도 반응이 없는 것처럼 보이지 않게 상자로 띄우고 그 자리로 옮긴다
 * (휴대폰에서는 단추 아래가 화면 밖일 수 있다). 다시 막히면 key가 바뀌어 새로 읽힌다
 */
function BlockedNotice({ blocked }: { blocked: BlockedQuestion }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.scrollIntoView({ block: 'nearest' });
  }, []);
  return (
    <div
      ref={box}
      role="alert"
      data-chat-issue={blocked.issue}
      className="scroll-my-4 space-y-1 rounded-md border border-notice-border bg-notice p-3 text-sm leading-relaxed break-words"
    >
      <p className="font-semibold">질문을 보내지 않았어요</p>
      <p>{CHAT_NOTICES[blocked.issue]}</p>
      {blocked.hint !== null && <p data-chat-hint>{blocked.hint}</p>}
      <p className="text-xs">쓴 글은 그대로 있고, 남은 질문 수도 줄지 않았어요.</p>
    </div>
  );
}

/** 질문 칸: 보내기 전 검사(질문 글자 수·생년월일·시각·전문 분야)에 걸리면 보내지 않고 안내한다 */
function ChatForm({ chat }: { chat: ChatConversation }) {
  const [question, setQuestion] = useState('');
  const [blocked, setBlocked] = useState<BlockedQuestion | null>(null);
  const closed = chat.remaining === 0;
  const submit = (event: SyntheticEvent) => {
    event.preventDefault();
    const issue = chat.ask(question);
    const attempt = (blocked?.attempt ?? 0) + 1;
    setBlocked(issue === null ? null : { issue, hint: retryHintOf(question), attempt });
    if (issue === null) setQuestion('');
  };
  return (
    <form onSubmit={submit} className="space-y-2" aria-label="상담 질문">
      <label htmlFor={QUESTION_ID} className="text-sm font-medium">
        질문
      </label>
      <QuestionInput value={question} disabled={closed} onChange={setQuestion} />
      <FormFooter chat={chat} length={question.trim().length} empty={question.trim() === ''} />
      {closed && (
        <p className="text-sm" role="status" data-chat-issue="limit">
          {CHAT_NOTICES.limit}
        </p>
      )}
      {!closed && blocked !== null && <BlockedNotice key={blocked.attempt} blocked={blocked} />}
    </form>
  );
}

/** 상담 칸의 입력: 계산 결과와 결과 화면이 함께 쓰는 운 시점 */
interface ChatSectionProps {
  readonly input: BirthInput;
  readonly result: CalculationResult;
  readonly mode: ViewMode;
  readonly timeline: LuckTimeline;
}

/**
 * AI 상담 칸 (T8.8, ADR-0005, FR-CHAT-01~05): 질문, 검사를 통과한 답, 문장별 근거.
 * 맥락은 쉬운 모드 풀이 글로 질문을 보낼 때 만든다. 운은 '운의 흐름'에서 고른 해를 따른다
 */
export function ChatSection({ input, result, mode, timeline }: ChatSectionProps) {
  const spouseStar = useCalcSettingsStore((state) => state.spouseStar);
  const chat = useChatConversation(() => {
    const variants = getSchoolProfile(result.options.profileId).tableVariants;
    const analysis = analyzeChart(result.pillars, variants);
    const year = timeline.year ?? timeline.currentYear;
    const source = { input, result, analysis, now: timeline.now, spouseStar };
    return chatContextOf(year === null ? source : { ...source, year });
  });
  return (
    <ScreenSection titleId="chat-title" title="AI 상담" data-chat>
      <div className="space-y-4">
        <ChatHead />
        <ChatLog chat={chat} mode={mode} />
        <ChatForm chat={chat} />
      </div>
    </ScreenSection>
  );
}
