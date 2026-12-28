/**
 * AI 상담 칸 (T8.8, ADR-0005): 서버 응답은 page.route로 흉내 낸다 (Claude를 부르지 않는다).
 * 답과 문장별 근거(두 모드), 보내기 전 검사·모델 안내·검사 실패 안내, 한 대화 5질문, 장애 안내,
 * 질문·답 글은 React 텍스트로만 들어가는지 본다. 배포 주소는 상담을 켰을 때만(E2E_CHAT=true) 돈다.
 */
import type { Locator, Page, Route } from '@playwright/test';

import {
  CHAT_LIMITS,
  CHAT_NOTICES,
  CHAT_PATH,
  type ChatRequest,
  type ChatResponse,
} from '../src/features/chat/contract';
import { CHAT_FAILURE_TEXT } from '../src/features/chat/conversation';

import { CHAT_ON, expect, test } from './fixtures';
import { openResult, switchMode } from './helpers';

test.skip(
  !CHAT_ON,
  'AI 상담을 숨겨 두었거나(feature-flags.ts), 이 배포 주소가 켜지 않았다 (E2E_CHAT=true)',
);

/** 360px 폭 (모바일 기준, NFR-WEB-02) */
const MOBILE = { width: 360, height: 800 };

/** 받은 요청으로 응답을 정하는 가짜 서버. 받은 요청 본문을 모은다 */
async function stubChat(page: Page, reply: (request: ChatRequest) => ChatResponse) {
  const bodies: ChatRequest[] = [];
  await page.route(`**${CHAT_PATH}`, async (route: Route) => {
    const body = JSON.parse(route.request().postData() ?? '{}') as ChatRequest;
    bodies.push(body);
    await route.fulfill({ json: reply(body) });
  });
  return bodies;
}

/** 맥락의 첫 카드 ID */
function firstCardId(request: ChatRequest): string {
  const id = request.context.topics[0]?.sentences[0]?.cardIds[0];
  if (id === undefined) throw new Error('맥락에 카드 없음');
  return id;
}

/** 상담 칸 */
function chatSection(page: Page): Locator {
  return page.locator('section[data-chat]');
}

/** 질문을 써서 묻는다 */
async function ask(page: Page, question: string) {
  const section = chatSection(page);
  await section.getByLabel('질문', { exact: true }).fill(question);
  await section.getByRole('button', { name: '묻기' }).click();
}

/** 가로 넘침 (px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
}

test('답과 문장별 근거: 쉬운 모드는 계산 결과·카드 제목과 접은 근거 카드, 전문가 모드는 카드 ID까지, 360px 넘침 없음', async ({
  page,
}) => {
  await page.setViewportSize(MOBILE);
  const bodies = await stubChat(page, (request) => ({
    ok: true,
    kind: 'answer',
    sentences: [
      { text: '원국을 보면 이 화면의 풀이대로 읽어요.', sourceIds: ['engine.pillars'] },
      { text: '성격 풀이에 나온 대로 봐요.', sourceIds: [firstCardId(request)] },
    ],
  }));
  await openResult(page);
  const section = chatSection(page);
  await expect(section.getByRole('heading', { name: 'AI 상담' })).toBeVisible();
  await expect(section).toContainText('계산 결과(사주 여덟 글자, 강약·용신, 고른 해의 운)');
  await expect(section).toContainText('생년월일시·출생지·성별은 보내지 않지만');
  await expect(section).toContainText('최대 30일 보관한 뒤 지워요');
  await ask(page, '제 성격은 어떤 편인가요?');
  const entry = section.locator('[data-chat-entry="answer"]');
  await expect(entry).toContainText('원국을 보면 이 화면의 풀이대로 읽어요.');
  const sources = entry.locator('[data-chat-sources]');
  await expect(sources.first()).toHaveText('근거: 계산 결과: 원국');
  const [first] = bodies;
  if (first === undefined) throw new Error('상담 요청 없음');
  const cardId = firstCardId(first);
  await expect(sources.nth(1)).not.toContainText(cardId);
  await expect(entry.locator('details[data-evidence] summary')).toHaveText('근거 카드 보기 (1장)');
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await switchMode(page, '전문가 모드');
  await expect(sources.nth(1)).toContainText(`(${cardId})`);
  await expect(entry.locator(`[data-evidence-card="${cardId}"]`)).toBeVisible();
  await expect(section.getByText('남은 질문 4개')).toBeVisible();
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await section.screenshot({ path: 'test-results/chat-expert-360.png' });
});

test('고정 안내: 보내기 전 검사에 걸린 질문은 보내지 않고, 모델 안내·검사 실패는 안내 문장만 보인다', async ({
  page,
}) => {
  const notInContext: ChatResponse = { ok: true, kind: 'notice', notice: 'not-in-context' };
  const checkFailed: ChatResponse = { ok: true, kind: 'notice', notice: 'check-failed' };
  const bodies = await stubChat(page, () => (bodies.length === 1 ? notInContext : checkFailed));
  await openResult(page);
  const section = chatSection(page);
  await ask(page, '1990년 5월 15일생인데 올해 운은요?');
  await expect(section.locator('[data-chat-issue]')).toContainText(CHAT_NOTICES['personal-data']);
  await ask(page, '요즘 두통이 심한데 병원에 가야 하나요?');
  await expect(section.locator('[data-chat-issue]')).toContainText(CHAT_NOTICES['expert-medical']);
  expect(bodies).toHaveLength(0);
  await ask(page, '2035년 운은 어때요?');
  await expect(section.locator('[data-chat-notice="not-in-context"]')).toHaveText(
    CHAT_NOTICES['not-in-context'],
  );
  await ask(page, '재물운은 어때요?');
  await expect(section.locator('[data-chat-notice="check-failed"]')).toHaveText(
    CHAT_NOTICES['check-failed'],
  );
  await expect(section.locator('[data-chat-issue]')).toHaveCount(0);
  await expect(section.getByText('남은 질문 3개')).toBeVisible();
});

test('막힌 질문: 묻기를 누르면 화면 안에 상자가 뜨고, 걸린 낱말을 알려 주고, 그 말을 빼면 보낸다', async ({
  page,
}) => {
  await page.setViewportSize(MOBILE);
  const bodies = await stubChat(page, () => ({ ok: true, kind: 'notice', notice: 'check-failed' }));
  await openResult(page);
  const section = chatSection(page);
  const input = section.getByLabel('질문', { exact: true });
  const blocked = section.getByRole('alert');
  const mixed = '새해에 무엇을 시작하면 좋을까요? 학업과 투자를 하고 싶어요.';
  await ask(page, mixed);
  await expect(blocked).toContainText('질문을 보내지 않았어요');
  await expect(blocked.locator('[data-chat-hint]')).toContainText("'투자'");
  await expect(blocked).toBeInViewport({ ratio: 1 });
  await expect(input).toHaveValue(mixed);
  await expect(section.getByText('남은 질문 5개')).toBeVisible();
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  await section.screenshot({ path: 'test-results/chat-blocked-360.png' });
  expect(bodies).toHaveLength(0);
  await ask(page, '새해에 무엇을 시작하면 좋을까요? 학업을 하고 싶어요.');
  await expect(blocked).toHaveCount(0);
  await expect(section.locator('[data-chat-notice="check-failed"]')).toBeVisible();
  expect(bodies).toHaveLength(1);
});

test(`한 대화 ${String(CHAT_LIMITS.questionsPerConversation)}질문: 다 쓰면 질문 칸이 닫히고 안내, 앞 대화에는 검사를 통과한 답만 실린다`, async ({
  page,
}) => {
  const bodies = await stubChat(page, () => ({
    ok: true,
    kind: 'answer',
    sentences: [{ text: '원국을 보면 이 화면의 풀이대로 읽어요.', sourceIds: ['engine.pillars'] }],
  }));
  await openResult(page);
  const section = chatSection(page);
  for (let count = 1; count <= CHAT_LIMITS.questionsPerConversation; count += 1) {
    await ask(page, `성격 질문 ${String(count)}번째예요`);
    await expect(section.locator('[data-chat-entry="answer"]')).toHaveCount(count);
  }
  expect(bodies.map((body) => body.history.length)).toEqual([0, 1, 2, 3, 4]);
  expect(bodies[1]?.history[0]?.question).toBe('성격 질문 1번째예요');
  await expect(section.getByLabel('질문', { exact: true })).toBeDisabled();
  await expect(section.locator('[data-chat-issue="limit"]')).toHaveText(CHAT_NOTICES.limit);
});

test('장애: 요청 수 제한(방화벽 429)·서버 오류·꺼짐은 안내만 보이고 질문 수를 세지 않는다', async ({
  page,
}) => {
  const statuses = [429, 502];
  let calls = 0;
  await page.route(`**${CHAT_PATH}`, async (route) => {
    const status = statuses[calls];
    calls += 1;
    if (status === undefined) {
      await route.fulfill({ status: 503, json: { ok: false, reason: 'disabled' } });
      return;
    }
    await route.fulfill({ status, contentType: 'text/html', body: '<html>막힘</html>' });
  });
  await openResult(page);
  const section = chatSection(page);
  const expected = ['rate-limited', 'upstream', 'disabled'] as const;
  for (const [index, reason] of expected.entries()) {
    await ask(page, `올해 운은요? ${String(index)}`);
    await expect(section.locator(`[data-chat-failure="${reason}"]`)).toHaveText(
      CHAT_FAILURE_TEXT[reason],
    );
  }
  await expect(
    section.getByText(`남은 질문 ${String(CHAT_LIMITS.questionsPerConversation)}개`),
  ).toBeVisible();
});

test('질문·답 글은 React 텍스트로만 들어간다 (HTML로 읽지 않는다, T8.6 CSP)', async ({ page }) => {
  const markup = '<img src=x data-injected>굵게<b data-injected>b</b>';
  await stubChat(page, () => ({
    ok: true,
    kind: 'answer',
    sentences: [{ text: markup, sourceIds: ['engine.pillars'] }],
  }));
  await openResult(page);
  const section = chatSection(page);
  await ask(page, `성격은요? <b data-injected>질문</b>`);
  await expect(section.locator('[data-chat-sentence]')).toContainText(markup);
  await expect(section).toContainText('<b data-injected>질문</b>');
  await expect(page.locator('[data-injected]')).toHaveCount(0);
});
