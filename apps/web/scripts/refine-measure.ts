/**
 * AI 다듬기 세 모델 비교 측정 (T5.7, Q8 비교 측정). 실제 Claude API를 부르므로 비용이 든다 (기본 표본 약 $1).
 * 표본: 고전·판정지 명조 274개 중 기본 프로파일 쉬운 모드 요청(원국 5주제 + 2026 올해 운)을 고르게 N개.
 * 잰 것: 주제별 출력 검사 통과율, 요청 전체 통과율, 토큰·비용, 통과 한 주제·한 요청당 비용, 응답 시간.
 *
 * 실행 (저장소 루트): pnpm refine:measure -- --charts 12 --out <결과 JSON 경로>
 * 키는 apps/web/.env.local의 ANTHROPIC_API_KEY를 --env-file-if-exists로만 읽는다 (값을 출력하지 않는다).
 */
import { writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

import Anthropic from '@anthropic-ai/sdk';
import { DEFAULT_SCHOOL_PROFILE_ID } from '@yeoksul/knowledge';

import { refinedTopicProblems, type RefineProblem } from '../src/features/refine/server/check';
import { refineWithClaude, type RefineCall } from '../src/features/refine/server/claude';
import { sampleRequests, type SampleRequest } from '../src/features/refine/server/sample-requests';

/** 백만 토큰당 가격 (달러, 2026-12 목록가, 10만 토큰 이하 프롬프트) */
const PRICES: Readonly<Record<string, { input: number; output: number }>> = {
  'claude-opus-5-6': { input: 4, output: 20 },
  'claude-opus-5-5': { input: 4, output: 20 },
  'claude-sonnet-5-6': { input: 2, output: 10 },
  'claude-haiku-5-5': { input: 0.1, output: 0.5 },
};
const TOKENS_PER_PRICE_UNIT = 1_000_000;
const DEFAULT_CHARTS = 12;
/** 기본으로 재는 모델 (Q8 비교 세 모델). Opus 5.5는 --models로 더한다 */
const DEFAULT_MODELS = ['claude-opus-5-6', 'claude-sonnet-5-6', 'claude-haiku-5-5'];
const MEASURE_YEAR = 2026;
/** process.argv에서 사용자 인자가 시작하는 자리 (node, 스크립트 다음) */
const FIRST_USER_ARG = 2;
/** 출력 숫자 꼴 */
const FORMAT = {
  half: 2,
  percent: 100,
  dollarDigits: 4,
  msPerSecond: 1000,
  jsonIndent: 2,
} as const;

/** 한 번 부른 기록 */
interface Trial {
  readonly caseId: string;
  readonly ms: number;
  readonly call: RefineCall;
  readonly topicProblems: readonly (readonly RefineProblem[])[];
}

/** 표본을 고르게 N개 고른다 */
function pickSamples(count: number): SampleRequest[] {
  const all = sampleRequests([MEASURE_YEAR]).filter(
    (sample) => sample.profileId === DEFAULT_SCHOOL_PROFILE_ID,
  );
  const step = all.length / count;
  return Array.from({ length: count }, (_, index) => all[Math.floor(index * step)]).filter(
    (sample): sample is SampleRequest => sample !== undefined,
  );
}

/** 한 모델로 표본을 차례대로 부른다 */
async function runModel(client: Anthropic, model: string, samples: readonly SampleRequest[]) {
  const trials: Trial[] = [];
  for (const sample of samples) {
    const start = performance.now();
    const call = await refineWithClaude(client.beta.messages, model, sample.request);
    const ms = performance.now() - start;
    const topicProblems = sample.request.topics.map((topic, index) => {
      if (!call.ok) return [];
      const sentences = call.output.topics[index]?.sentences;
      return sentences === undefined
        ? (['empty'] as const)
        : refinedTopicProblems(topic, sentences);
    });
    trials.push({ caseId: sample.caseId, ms, call, topicProblems });
    process.stdout.write(`${model} ${sample.caseId} ${call.ok ? 'ok' : call.reason}\n`);
  }
  return trials;
}

/** 기록의 비용 (달러). 응답 모델(거절 대체로 바뀌었을 수 있다)의 가격으로 센다 */
function costOf(trial: Trial, requested: string): number {
  const usage = trial.call.usage;
  if (usage === undefined) return 0;
  const price = PRICES[usage.model] ?? PRICES[requested] ?? { input: 0, output: 0 };
  return (
    (usage.inputTokens * price.input + usage.outputTokens * price.output) / TOKENS_PER_PRICE_UNIT
  );
}

/** 모델 하나의 요약 */
function summarize(model: string, trials: readonly Trial[]) {
  const okTrials = trials.filter((trial) => trial.call.ok);
  const topics = okTrials.flatMap((trial) => trial.topicProblems);
  const passedTopics = topics.filter((problems) => problems.length === 0).length;
  const fullPass = okTrials.filter((t) => t.topicProblems.every((p) => p.length === 0)).length;
  const cost = trials.reduce((sum, trial) => sum + costOf(trial, model), 0);
  const ms = trials.map((trial) => trial.ms).sort((a, b) => a - b);
  const count = (values: readonly string[]) =>
    Object.fromEntries([...new Set(values)].map((v) => [v, values.filter((x) => x === v).length]));
  return {
    model,
    calls: trials.length,
    failures: count(trials.flatMap((t) => (t.call.ok ? [] : [t.call.reason]))),
    topics: topics.length,
    passedTopics,
    fullPass,
    problems: count(topics.flat()),
    cost,
    costPerPassedTopic: passedTopics === 0 ? null : cost / passedTopics,
    costPerFullPass: fullPass === 0 ? null : cost / fullPass,
    medianMs: ms[Math.floor(ms.length / FORMAT.half)] ?? 0,
    maxMs: ms.at(-1) ?? 0,
    tokens: trials.map((t) => t.call.usage).filter((u) => u !== undefined),
  };
}

/** 표 한 줄 */
function tableRow(summary: ReturnType<typeof summarize>): string {
  const percent = (part: number, whole: number) =>
    whole === 0 ? '-' : `${((part / whole) * FORMAT.percent).toFixed(0)}%`;
  const dollars = (value: number | null) =>
    value === null ? '-' : `$${value.toFixed(FORMAT.dollarDigits)}`;
  return [
    summary.model,
    `${String(summary.passedTopics)}/${String(summary.topics)} (${percent(summary.passedTopics, summary.topics)})`,
    `${String(summary.fullPass)}/${String(summary.calls)}`,
    dollars(summary.cost),
    dollars(summary.costPerPassedTopic),
    dollars(summary.costPerFullPass),
    `${(summary.medianMs / FORMAT.msPerSecond).toFixed(1)}s / ${(summary.maxMs / FORMAT.msPerSecond).toFixed(1)}s`,
    JSON.stringify(summary.failures),
    JSON.stringify(summary.problems),
  ].join(' | ');
}

/** 실행 */
async function main(): Promise<void> {
  const { values } = parseArgs({
    // pnpm이 넘기는 '--'는 버린다
    args: process.argv.slice(FIRST_USER_ARG).filter((arg) => arg !== '--'),
    options: {
      charts: { type: 'string', default: String(DEFAULT_CHARTS) },
      models: { type: 'string', default: DEFAULT_MODELS.join(',') },
      out: { type: 'string' },
    },
  });
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (apiKey === undefined || apiKey.length === 0) {
    process.stderr.write(
      'ANTHROPIC_API_KEY가 없습니다. apps/web/.env.local에 넣은 뒤 다시 실행하세요.\n',
    );
    process.exitCode = 1;
    return;
  }
  // 키를 직접 넘겨 다른 자격 증명으로 넘어가지 않게 한다 (월 한도는 이 키의 작업 공간)
  const client = new Anthropic({ apiKey });
  const samples = pickSamples(Number(values.charts));
  const models = values.models.split(',');
  const results = await Promise.all(models.map((model) => runModel(client, model, samples)));
  const summaries = models.map((model, index) => summarize(model, results[index] ?? []));
  printTable(summaries);
  if (values.out !== undefined) {
    writeFileSync(
      values.out,
      JSON.stringify({ samples, results, summaries }, null, FORMAT.jsonIndent),
    );
  }
}

/** 요약 표를 출력한다 */
function printTable(summaries: readonly ReturnType<typeof summarize>[]): void {
  process.stdout.write(
    `\n모델 | 주제 통과 | 요청 전체 통과 | 비용 | 통과 주제당 | 통과 요청당 | 응답 시간(중앙/최대) | 실패 | 검사 걸림\n`,
  );
  summaries.forEach((summary) => process.stdout.write(`${tableRow(summary)}\n`));
}

await main();
