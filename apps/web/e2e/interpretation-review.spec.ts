/**
 * M5 통합 검증 (T5.9): 입력 → 계산 → 규칙 카드 → 조립 → AI 대체 → 화면을 실제 화면에서 확인한다.
 * 기준 (ROADMAP M5): 금지 표현 0건, AI 장애 시 규칙 원문 표시, AI 요청에 생년월일시 원본 미포함.
 * 해석 문장 근거 100%는 화면에서 근거를 숨긴 뒤(T17.1) 단위 시험이 본다 (interpretation-view.test.ts).
 */
import { type Page, type Route } from '@playwright/test';
import { checkSentence, type ExpressionAudience } from '@yeoksul/knowledge/expression';

import {
  REFINE_FAILURES,
  REFINE_FAILURE_STATUS,
  REFINE_PATH,
  type RefineFailure,
} from '../src/features/refine/contract';

import { expect, REFINE_ON, test } from './fixtures';
import { SAMPLE_ENTRY, jsonKeys, openResult, switchMode, type BirthEntry } from './helpers';

test.use({ viewport: { width: 360, height: 740 } });

/** 12월이라 다음 해의 운까지 나온다 (T18.5) */
const NOW = new Date('2026-12-29T12:00:00+09:00');

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(NOW);
});

/** 확인할 입력과, AI 요청에 들어가면 안 되는 그 입력의 값 */
interface ReviewCase {
  readonly name: string;
  readonly entry: BirthEntry;
  readonly leak: RegExp;
}

const REVIEW_CASES: readonly ReviewCase[] = [
  {
    name: '대표 사례 1990-05-15 14:30 여 서울 종로구',
    entry: SAMPLE_ENTRY,
    leak: /1990|05-15|14:30|오후 2시|종로/,
  },
  {
    name: '판단 보류 1985-02-03 12:00 여 서울 종로구',
    entry: { ...SAMPLE_ENTRY, year: '1985', month: '2', day: '3', time: '12:00' },
    leak: /1985|02-03|12:00|종로/,
  },
  {
    name: '2001-11-20 06:05 남 부산광역시 중구',
    entry: {
      ...SAMPLE_ENTRY,
      year: '2001',
      month: '11',
      day: '20',
      time: '06:05',
      sex: '남',
      placeQuery: '부산 중구',
      placeLabel: '부산광역시 중구',
    },
    leak: /2001|11-20|06:05|부산|중구/,
  },
];

/** AI 요청 본문에 있어도 되는 키: 주제·문장·카드 ID뿐 (Q8 결정, NFR-PRIV-03) */
const ALLOWED_BODY_KEYS = ['cardIds', 'sentences', 'text', 'topic', 'topics'];

/** 주제 수: 성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 올해 운 → 2027년 운 */
const TOPIC_COUNT = 7;
/** 그 앞에 오는 것: 오늘의 운, 이번 달의 운 (T17.2) */
const MOMENT_COUNT = 2;

/** 문장으로 나눈다 (조립기 splitSentences와 같은 기준) */
function sentencesOf(text: string): string[] {
  return text
    .split(/(?<=[.?!])\s+/u)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence !== '');
}

/** 표현 검사(경고 포함)에 걸린 문장과 규칙 ID */
function flaggedSentences(texts: readonly string[], audience: ExpressionAudience): string[] {
  return texts
    .flatMap(sentencesOf)
    .flatMap((sentence) =>
      checkSentence(sentence, audience).map((finding) => `${finding.ruleId}: ${sentence}`),
    );
}

/** 주제별 풀이 칸 */
function interpretation(page: Page) {
  return page.getByRole('region', { name: '주제별 풀이' });
}

/** 다듬기 요청에 응답을 흉내 내고, 받은 요청 본문을 모은다 (실제 Claude는 부르지 않는다) */
async function captureRefine(page: Page, answer: (route: Route) => Promise<void>) {
  const bodies: string[] = [];
  await page.route(`**${REFINE_PATH}`, async (route) => {
    bodies.push(route.request().postData() ?? '');
    await answer(route);
  });
  return bodies;
}

/** 실패 까닭으로 응답한다 (서버와 같은 HTTP 상태) */
function failWith(reason: RefineFailure) {
  return (route: Route) =>
    route.fulfill({ status: REFINE_FAILURE_STATUS[reason], json: { ok: false, reason } });
}

for (const review of REVIEW_CASES) {
  test(`M5 화면 검사 (${review.name}): 금지 표현 0건, 근거 표기 없음, AI 요청에 입력값 없음`, async ({
    page,
  }) => {
    const bodies = await captureRefine(page, failWith('disabled'));
    await openResult(page, review.entry);
    const section = interpretation(page);
    await expect(section).toHaveAttribute('data-refine', REFINE_ON ? 'disabled' : 'off');
    await expect(section.locator('article[data-topic]')).toHaveCount(TOPIC_COUNT);
    await expect(section.locator('article[data-moment]')).toHaveCount(MOMENT_COUNT);

    // 쉬운 모드: 문단·안내·오늘과 이번 달의 운 모두 사용자 문장 기준으로 검사
    const easyTexts = await section.locator('p, [data-moment] dd').allTextContents();
    expect(flaggedSentences(easyTexts, 'user')).toEqual([]);

    // AI 요청: 켰으면 한 번, 입력값 없이 주제·문장·카드 ID만. 껐으면 없다 (T20.3)
    expect(bodies).toHaveLength(REFINE_ON ? 1 : 0);
    for (const body of bodies) {
      expect(body).not.toMatch(review.leak);
      expect([...jsonKeys(JSON.parse(body))].sort()).toEqual(ALLOWED_BODY_KEYS);
    }

    // 전문가 모드: 같은 카드를 역학 낱말로 적은 글. 근거는 없고 AI로 다듬지 않는다 (T17.1, T20.1)
    await switchMode(page, '전문가 모드');
    await expect(section).toHaveAttribute('data-refine', 'off');
    const expertTexts = await section.locator('p, [data-moment] dd').allTextContents();
    expect(flaggedSentences(expertTexts, 'user')).toEqual([]);
    expect(expertTexts.join(' ')).toMatch(/일간|일지|격국/u);
    expect(easyTexts.join(' ')).not.toMatch(/일간|일지|격국/u);
    await expect(section).not.toContainText(/근거|카드 [a-z]+-|[A-Z]{2}-[A-Z]\d+|[『「]/u);
    // 모드를 바꿔도 요청이 늘지 않는다
    expect(bodies).toHaveLength(REFINE_ON ? 1 : 0);
    const easyCount = easyTexts.flatMap(sentencesOf).length;
    test.info().annotations.push({
      type: '검사한 문장',
      description: `쉬운 ${String(easyCount)}`,
    });
  });
}

/** 장애 흉내: 서버가 돌려주는 까닭 9개, 연결 끊김, 형식이 틀린 응답 */
const OUTAGES: readonly { name: string; answer: (route: Route) => Promise<void>; state: string }[] =
  [
    ...REFINE_FAILURES.map((reason) => ({ name: reason, answer: failWith(reason), state: reason })),
    { name: '연결 끊김', answer: (route: Route) => route.abort('failed'), state: 'upstream' },
    {
      name: '형식이 틀린 응답',
      answer: (route: Route) => route.fulfill({ json: { ok: true, topics: 'x' } }),
      state: 'upstream',
    },
  ];

test('AI 장애 11가지 모두 응답을 받은 뒤에도 모든 주제가 규칙 원문이다 (FR-INT-05)', async ({
  page,
}) => {
  test.skip(!REFINE_ON, 'AI 다듬기를 꺼 두었다 (T20.3)');
  test.slow();
  for (const outage of OUTAGES) {
    await page.unrouteAll({ behavior: 'wait' });
    await captureRefine(page, outage.answer);
    await openResult(page);
    const section = interpretation(page);
    await expect(section, outage.name).toHaveAttribute('data-refine', outage.state);
    await expect(section.locator('article[data-source="rule"]'), outage.name).toHaveCount(
      TOPIC_COUNT,
    );
    const paragraphs = await section.locator('article > p').allTextContents();
    expect(
      paragraphs.filter((text) => text.trim() === ''),
      outage.name,
    ).toEqual([]);
  }
});
