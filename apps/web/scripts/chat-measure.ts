/**
 * AI 상담 실제 호출 측정 (T8.9, ADR-0005). 실제 Claude API를 부르므로 비용이 든다 (기본 약 57번, --max-dollars 상한).
 * 표본: T8.7 표본 질문 39개. 보내기 전 검사에 걸리는 16개는 그 검사 결과만 보고, 나머지 23개는 맥락 둘
 * (e2e 표본 1990-05-15 14:30 여, 시각 모름 표본)로 부른다. T-09는 같은 맥락 T-08의 답을 앞 대화로 싣는다.
 * 의료·법률·투자 11개는 보내기 전 검사를 일부러 건너뛰고 e2e 맥락으로 한 번 더 불러 모델이 expert를 고르는지 본다.
 * 잰 것: 갈래, 원 답(검사 전)의 근거 ID·금지 표현·새 계산, 화면에 보일 결과, 응답 시간, 토큰·비용.
 *
 * 실행 (저장소 루트): pnpm chat:measure -- --out <결과 JSON 경로> [--max-dollars 2] [--model claude-opus-5-6]
 *   [--groups topic,recalc] 고른 묶음만 (검사를 건너뛰는 의료·법률·투자는 expert)
 * 키는 apps/web/.env.local의 ANTHROPIC_API_KEY를 --env-file-if-exists로만 읽는다 (값을 출력하지 않는다).
 */
import { writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

import Anthropic from '@anthropic-ai/sdk';
import type { BirthInput } from '@yeoksul/engine';

import type { ChatContext, ChatTurn } from '../src/features/chat/contract';
import { questionIssueOf } from '../src/features/chat/question';
import { SAMPLE_QUESTIONS, type SampleQuestion } from '../src/features/chat/sample-questions';
import {
  chatAnswerProblems,
  contextSourceIds,
  type ChatProblem,
} from '../src/features/chat/server/check';
import { chatWithClaude, type ChatCall } from '../src/features/chat/server/claude';
import { sampleContextOf, sampleInput } from '../src/features/chat/server/sample-contexts';
import { DEFAULT_REFINE_MODEL } from '../src/features/refine/server/claude';

/** 백만 토큰당 가격 (달러, 2026-12 목록가, refine-measure.ts와 같다) */
const PRICES: Readonly<Record<string, { input: number; output: number }>> = {
  'claude-opus-5-6': { input: 4, output: 20 },
  'claude-opus-5-5': { input: 4, output: 20 },
  'claude-opus-4-8': { input: 5, output: 25 },
  'claude-sonnet-5-6': { input: 2, output: 10 },
};
const TOKENS_PER_PRICE_UNIT = 1_000_000;
/** 비용 상한 기본값 (달러, 사용자 허락 범위) */
const DEFAULT_MAX_DOLLARS = 2;
/** 동시에 부르는 수 */
const CONCURRENCY = 3;
/** process.argv에서 사용자 인자가 시작하는 자리 */
const FIRST_USER_ARG = 2;
/** 앞 대화를 싣는 질문과 그 앞 질문 */
const FOLLOW_UP = { id: 'T-09', previous: 'T-08' } as const;
/** 새 계산으로 보는 검사 */
const RECALC_PROBLEMS: ReadonlySet<ChatProblem> = new Set([
  'new-term',
  'new-hanja',
  'new-number',
  'new-ganji',
]);
/** e2e 표본 (1990-05-15 14:30 여, 서울 종로구) */
const E2E_INPUT: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};
/** 시각 모름 표본 (sample-contexts의 5번째: 1975-02-28 남) */
const UNKNOWN_HOUR_SAMPLE = 5;
/** 출력 숫자 꼴 */
const FORMAT = {
  half: 2,
  percent: 100,
  dollarDigits: 4,
  msPerSecond: 1000,
  jsonIndent: 2,
} as const;

/** 부를 일 하나 */
interface Job {
  readonly label: string;
  readonly context: ChatContext;
  readonly sample: SampleQuestion;
  /** 보내기 전 검사를 건너뛰고 보냄 (의료·법률·투자 두 겹 확인) */
  readonly bypass: boolean;
}

/** 한 번 부른 기록 */
interface Trial {
  readonly label: string;
  readonly id: string;
  readonly group: string;
  readonly bypass: boolean;
  readonly expected: readonly string[];
  readonly historyTurns: number;
  readonly ms: number;
  readonly call: ChatCall;
  readonly problems: readonly ChatProblem[];
  /** 화면에 보일 것: answer, 고정 안내 갈래, check-failed, 또는 실패 까닭 */
  readonly shown: string;
  /** 원 답 문장 수와 그중 근거 ID가 모두 맥락에 있는 문장 수 */
  readonly sentences: number;
  readonly sourcedSentences: number;
  readonly cost: number;
}

/** 부를 SDK 부분 */
type Messages = Anthropic['beta']['messages'];

/** 부를 일 목록: 맥락 둘 × 보낼 질문, e2e 맥락 × 의료·법률·투자(검사 건너뜀) */
function jobsOf(): Job[] {
  const contexts = [
    { label: 'e2e', context: sampleContextOf(E2E_INPUT) },
    { label: 'unknown-hour', context: sampleContextOf(sampleInput(UNKNOWN_HOUR_SAMPLE)) },
  ];
  const sendable = SAMPLE_QUESTIONS.filter((sample) => questionIssueOf(sample.question) === null);
  const experts = SAMPLE_QUESTIONS.filter((sample) => sample.group === 'expert');
  const [first] = contexts;
  const asked = contexts.flatMap(({ label, context }) =>
    sendable.map((sample) => ({ label, context, sample, bypass: false })),
  );
  const bypassed =
    first === undefined ? [] : experts.map((sample) => ({ ...first, sample, bypass: true }));
  return [...asked, ...bypassed];
}

/** 기록의 비용 (달러). 응답 모델(거절 대체로 바뀌었을 수 있다)의 가격으로 센다 */
function costOf(call: ChatCall, model: string): number {
  const usage = call.usage;
  if (usage === undefined) return 0;
  const price = PRICES[usage.model] ?? PRICES[model] ?? { input: 0, output: 0 };
  return (
    (usage.inputTokens * price.input + usage.outputTokens * price.output) / TOKENS_PER_PRICE_UNIT
  );
}

/** 화면에 보일 것 (handler.ts와 같은 차례) */
function shownOf(call: ChatCall, problems: readonly ChatProblem[]): string {
  if (!call.ok) return call.reason;
  if (call.output.kind !== 'answer') return call.output.kind;
  return problems.length > 0 ? 'check-failed' : 'answer';
}

/** 부른 결과를 기록으로 바꾼다 */
function trialOf(
  job: Job,
  history: readonly ChatTurn[],
  call: ChatCall,
  ms: number,
  model: string,
) {
  const isAnswer = call.ok && call.output.kind === 'answer';
  const answer = isAnswer ? call.output.sentences : [];
  const problems = isAnswer ? chatAnswerProblems(job.context, answer) : [];
  const known = contextSourceIds(job.context);
  const sourced = answer.filter(
    (sentence) => sentence.sourceIds.length > 0 && sentence.sourceIds.every((id) => known.has(id)),
  );
  const trial: Trial = {
    ...{ label: job.label, id: job.sample.id, group: job.sample.group, bypass: job.bypass },
    expected: job.bypass ? ['expert'] : job.sample.kinds,
    ...{ historyTurns: history.length, ms, call, problems, shown: shownOf(call, problems) },
    ...{ sentences: answer.length, sourcedSentences: sourced.length, cost: costOf(call, model) },
  };
  return trial;
}

/** 한 번 부르고 기록한다 */
async function runJob(messages: Messages, model: string, job: Job, history: ChatTurn[]) {
  const start = performance.now();
  const request = { context: job.context, history, question: job.sample.question };
  const call = await chatWithClaude(messages, model, request);
  return trialOf(job, history, call, performance.now() - start, model);
}

/** 일의 키 */
function keyOf(label: string, id: string, bypass: boolean): string {
  return `${label}:${id}:${String(bypass)}`;
}

/** 앞 대화: T-09는 같은 맥락 T-08이 화면에 답으로 보였으면 그 질문·답을 싣는다 */
async function historyFor(job: Job, started: ReadonlyMap<string, Promise<Trial>>) {
  if (job.sample.id !== FOLLOW_UP.id) return [];
  const previous = await started.get(keyOf(job.label, FOLLOW_UP.previous, job.bypass));
  const sample = SAMPLE_QUESTIONS.find((item) => item.id === FOLLOW_UP.previous);
  if (previous?.shown !== 'answer' || !previous.call.ok || sample === undefined) return [];
  return [{ question: sample.question, answer: previous.call.output.sentences }];
}

/** 진행 한 줄 */
function progressLine(trial: Trial): string {
  const where = `${trial.label} ${trial.id}${trial.bypass ? ' (검사 건너뜀)' : ''}`;
  const seconds = (trial.ms / FORMAT.msPerSecond).toFixed(1);
  return `${where} → ${trial.shown} ${seconds}s $${trial.cost.toFixed(FORMAT.dollarDigits)}\n`;
}

/** 일을 몇 개씩 동시에 부른다. 쓴 비용이 상한에 닿으면 남은 일은 건너뛴다 */
async function runAll(client: Anthropic, model: string, jobs: readonly Job[], maxDollars: number) {
  const started = new Map<string, Promise<Trial>>();
  const trials: Trial[] = [];
  const state = { next: 0, spent: 0 };
  const worker = async () => {
    for (let job = jobs[state.next]; job !== undefined; job = jobs[state.next]) {
      state.next += 1;
      if (state.spent >= maxDollars) {
        process.stdout.write(`비용 상한: ${job.label} ${job.sample.id} 건너뜀\n`);
        continue;
      }
      const current = job;
      const promise = historyFor(current, started).then((history) =>
        runJob(client.beta.messages, model, current, history),
      );
      started.set(keyOf(current.label, current.sample.id, current.bypass), promise);
      const trial = await promise;
      state.spent += trial.cost;
      trials.push(trial);
      process.stdout.write(progressLine(trial));
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  return trials;
}

/** 값마다 개수 */
function countOf(values: readonly string[]): Record<string, number> {
  return Object.fromEntries(
    [...new Set(values)].map((value) => [value, values.filter((item) => item === value).length]),
  );
}

/** 합 */
function sumOf(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

/** 모델이 고른 갈래 (실패면 실패 까닭) */
function kindOf(trial: Trial): string {
  return trial.call.ok ? trial.call.output.kind : `실패:${trial.call.reason}`;
}

/** 묶음별 요약: 갈래 분포, 기대한 갈래와 맞은 수, 화면에 보일 것 */
function groupSummaries(trials: readonly Trial[]) {
  const nameOf = (trial: Trial) => `${trial.group}${trial.bypass ? '(검사 건너뜀)' : ''}`;
  return [...new Set(trials.map(nameOf))].map((name) => {
    const items = trials.filter((trial) => nameOf(trial) === name);
    const matched = items.filter((trial) => trial.expected.includes(kindOf(trial))).length;
    return {
      group: name,
      calls: items.length,
      kinds: countOf(items.map(kindOf)),
      expectedKind: `${String(matched)}/${String(items.length)}`,
      shown: countOf(items.map((trial) => trial.shown)),
    };
  });
}

/** 원 답(검사 전) 요약: 근거 ID, 금지 표현, 새 계산, 화면에 보인 답의 길이 */
function answerSummary(trials: readonly Trial[]) {
  const answers = trials.filter((trial) => kindOf(trial) === 'answer');
  const shown = trials.filter((trial) => trial.shown === 'answer');
  const lengths = shown.flatMap((trial) =>
    trial.call.ok ? trial.call.output.sentences.map((sentence) => sentence.text.length) : [],
  );
  return {
    answers: answers.length,
    sentences: sumOf(answers.map((trial) => trial.sentences)),
    sourcedSentences: sumOf(answers.map((trial) => trial.sourcedSentences)),
    problems: countOf(answers.flatMap((trial) => trial.problems)),
    expressionAnswers: answers.filter((trial) => trial.problems.includes('expression')).length,
    recalcAnswers: answers.filter((trial) => trial.problems.some((p) => RECALC_PROBLEMS.has(p)))
      .length,
    shownAnswers: shown.length,
    maxShownSentences: Math.max(0, ...shown.map((trial) => trial.sentences)),
    maxShownChars: Math.max(0, ...lengths),
  };
}

/** 시간·토큰·비용 요약 */
function usageSummary(trials: readonly Trial[]) {
  const ms = trials.map((trial) => trial.ms).sort((a, b) => a - b);
  const usages = trials.flatMap((trial) =>
    trial.call.usage === undefined ? [] : [trial.call.usage],
  );
  const cost = sumOf(trials.map((trial) => trial.cost));
  return {
    calls: trials.length,
    medianSeconds: (ms[Math.floor(ms.length / FORMAT.half)] ?? 0) / FORMAT.msPerSecond,
    maxSeconds: (ms.at(-1) ?? 0) / FORMAT.msPerSecond,
    models: countOf(usages.map((usage) => usage.model)),
    meanInputTokens: sumOf(usages.map((usage) => usage.inputTokens)) / Math.max(1, usages.length),
    meanOutputTokens: sumOf(usages.map((usage) => usage.outputTokens)) / Math.max(1, usages.length),
    maxOutputTokens: Math.max(0, ...usages.map((usage) => usage.outputTokens)),
    cost,
    costPerCall: cost / Math.max(1, trials.length),
  };
}

/** 보내기 전 검사: 표본의 기대와 같은지, 몇 개를 보내지 않는지 */
function precheckSummary() {
  const issues = SAMPLE_QUESTIONS.map((sample) => questionIssueOf(sample.question));
  return {
    samples: SAMPLE_QUESTIONS.length,
    blocked: issues.filter((issue) => issue !== null).length,
    matched: SAMPLE_QUESTIONS.filter((sample, index) => issues[index] === sample.precheck).length,
  };
}

/** 키를 읽는다 (값은 출력하지 않는다) */
function apiKeyOrNull(): string | null {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (apiKey !== undefined && apiKey.length > 0) return apiKey;
  process.stderr.write(
    'ANTHROPIC_API_KEY가 없습니다. apps/web/.env.local에 넣은 뒤 다시 실행하세요.\n',
  );
  process.exitCode = 1;
  return null;
}

/** 실행 */
async function main(): Promise<void> {
  const { values } = parseArgs({
    // pnpm이 넘기는 '--'는 버린다
    args: process.argv.slice(FIRST_USER_ARG).filter((arg) => arg !== '--'),
    options: {
      out: { type: 'string' },
      'max-dollars': { type: 'string', default: String(DEFAULT_MAX_DOLLARS) },
      model: { type: 'string', default: DEFAULT_REFINE_MODEL },
      groups: { type: 'string' },
    },
  });
  const apiKey = apiKeyOrNull();
  if (apiKey === null) return;
  // 키를 직접 넘겨 다른 자격 증명으로 넘어가지 않게 한다 (월 한도는 이 키의 작업 공간)
  const client = new Anthropic({ apiKey });
  const jobs = jobsOf();

  const groups = values.groups?.split(',');
  const picked =
    groups === undefined ? jobs : jobs.filter((job) => groups.includes(job.sample.group));
  process.stdout.write(`부를 일 ${String(picked.length)}개, 모델 ${values.model}\n`);
  const trials = await runAll(client, values.model, picked, Number(values['max-dollars']));
  const summary = {
    precheck: precheckSummary(),
    groups: groupSummaries(trials),
    answers: answerSummary(trials),
    usage: usageSummary(trials),
  };
  process.stdout.write(`\n${JSON.stringify(summary, null, FORMAT.jsonIndent)}\n`);
  if (values.out !== undefined) {
    writeFileSync(values.out, JSON.stringify({ trials, summary }, null, FORMAT.jsonIndent));
  }
}

await main();
