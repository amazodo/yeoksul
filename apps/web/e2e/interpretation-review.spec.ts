/**
 * M5 통합 검증 (T5.9): 입력 → 계산 → 규칙 카드 → 조립 → AI 대체 → 화면을 실제 화면에서 확인한다.
 * 기준 (ROADMAP M5): 해석 문장 근거 100%, 금지 표현 0건, AI 장애 시 규칙 원문 표시,
 * AI 요청에 생년월일시 원본 미포함.
 */
import { type Page, type Route } from '@playwright/test';
import { checkSentence, type ExpressionAudience } from '@yeoksul/knowledge/expression';
import { listRuleCards } from '@yeoksul/knowledge/rules';

import {
  REFINE_FAILURES,
  REFINE_FAILURE_STATUS,
  REFINE_PATH,
  type RefineFailure,
} from '../src/features/refine/contract';

import { expect, test } from './fixtures';
import { SAMPLE_ENTRY, jsonKeys, openResult, switchMode, type BirthEntry } from './helpers';

test.use({ viewport: { width: 360, height: 740 } });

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
    leak: /1990|05-15|14:30|종로/,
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

/** 주제 수: 성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 올해 운 */
const TOPIC_COUNT = 6;

const CARDS = listRuleCards();
const CARD_IDS = new Set(CARDS.map((card) => card.id));
const SOURCE_IDS = new Set(CARDS.flatMap((card) => card.sources.map((source) => source.id)));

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

/** 전문가 모드 문장마다 [문장, 카드 ID들, 자료 ID들] */
async function expertSentences(page: Page) {
  return interpretation(page)
    .locator('li[data-sentence]')
    .evaluateAll((items) =>
      items.map((item) => {
        const meta = item.querySelector('span.block')?.textContent ?? '';
        const [cards = '', sources = ''] = meta.replace(/^카드 /u, '').split(' · 자료 ');
        return {
          text: item.childNodes[0]?.textContent ?? '',
          cardIds: cards.split(', ').filter((id) => id !== ''),
          sourceIds: sources.split(', ').filter((id) => id !== ''),
        };
      }),
    );
}

for (const review of REVIEW_CASES) {
  test(`M5 화면 검사 (${review.name}): 근거 100%, 금지 표현 0건, AI 요청에 입력값 없음`, async ({
    page,
  }) => {
    const bodies = await captureRefine(page, failWith('disabled'));
    await openResult(page, review.entry);
    const section = interpretation(page);
    await expect(section).toHaveAttribute('data-refine', 'disabled');
    await expect(section.locator('article')).toHaveCount(TOPIC_COUNT);

    // 쉬운 모드: 문단·안내·근거 보기 글 모두 사용자 문장 기준으로 검사
    const easyTexts = await section.locator('p').allTextContents();
    expect(flaggedSentences(easyTexts, 'user')).toEqual([]);

    // AI 요청: 한 번, 입력값 없이 주제·문장·카드 ID만
    expect(bodies).toHaveLength(1);
    const body = bodies[0] ?? '';
    expect(body).not.toMatch(review.leak);
    expect([...jsonKeys(JSON.parse(body))].sort()).toEqual(ALLOWED_BODY_KEYS);

    // 전문가 모드: 모든 문장에 있는 카드 ID와 자료 ID, 전문가 문장 기준 표현 검사
    await switchMode(page, '전문가 모드');
    await expect(section).toHaveAttribute('data-refine', 'off');
    const sentences = await expertSentences(page);
    expect(sentences.length).toBeGreaterThan(0);
    const unbacked = sentences.filter(
      (sentence) =>
        sentence.cardIds.length === 0 ||
        sentence.sourceIds.length === 0 ||
        !sentence.cardIds.every((id) => CARD_IDS.has(id)) ||
        !sentence.sourceIds.every((id) => SOURCE_IDS.has(id)),
    );
    expect(unbacked).toEqual([]);
    const expertNotes = await section.locator('article > p').allTextContents();
    const expertTexts = sentences.map((sentence) => sentence.text);
    expect(flaggedSentences(expertTexts, 'expert')).toEqual([]);
    expect(flaggedSentences(expertNotes, 'user')).toEqual([]);
    expect(bodies).toHaveLength(1);
    const easyCount = easyTexts.flatMap(sentencesOf).length;
    const cardCount = new Set(sentences.flatMap((sentence) => sentence.cardIds)).size;
    test.info().annotations.push({
      type: '검사한 문장',
      description: `쉬운 ${String(easyCount)} · 전문가 ${String(sentences.length)} · 카드 ${String(cardCount)}`,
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

test('AI 장애 11가지 모두 응답을 받은 뒤에도 여섯 주제가 규칙 원문이다 (FR-INT-05)', async ({
  page,
}) => {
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
