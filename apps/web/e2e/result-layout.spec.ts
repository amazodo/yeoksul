/**
 * 결과 화면 정리 (T6.2): 칸 바로가기 이동과 모드별 칸 차례(쉬운 모드는 주제마다, T18.5), 세운 연도를 바꾸면 주제별 풀이의 운 문단도
 * 그해로 바뀜(AI 다듬기는 다시 부르지 않음), 서비스 이름(머리글·문서 제목·메타 정보), 360px 넘침 없음.
 */
import { type Locator, type Page, type Route } from '@playwright/test';

import { REFINE_PATH } from '../src/features/refine/contract';
import {
  resultSectionLinksOf,
  resultSectionsOf,
  topicLinksOf,
  type ResultSectionLink,
} from '../src/features/saju/result-sections';

import { CHAT_ON, expect, REFINE_ON, test } from './fixtures';
import { openResult, switchMode } from './helpers';

/** 360px 휴대폰 화면 (NFR-WEB-02) */
const MOBILE = { width: 360, height: 740 } as const;
/** 화면을 여는 순간: 2026-12-25 정오(한국), 올해는 2026년 사주 연도 */
const NOW = new Date('2026-12-25T12:00:00+09:00');
/** 기본 입력에서 운 문단이 2026년과 다른 해 (interpretation-view.test.ts) */
const OTHER_YEAR = '2028';
const REFINED_TEXT = 'AI가 다듬은 글이에요.';
/** 고른 해의 운 문단. 12월이라 그 뒤에 다음 해의 운이 하나 더 있다 (glance.spec.ts) */
const YEAR_TOPIC = 'article[data-topic="year"]:has(#interpretation-year)';

test.use({ viewport: MOBILE });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(NOW);
});

/** AI 다듬기를 꺼진 것으로 흉내 낸다 (규칙 원문만) */
async function refineDisabled(page: Page) {
  await page.route(`**${REFINE_PATH}`, (route) =>
    route.fulfill({ status: 503, json: { ok: false, reason: 'disabled' } }),
  );
}

/** AI 다듬기 응답을 흉내 낸다: 모든 주제를 다듬은 글로. 요청 수를 돌려준다 */
async function refineAll(page: Page): Promise<() => number> {
  let count = 0;
  await page.route(`**${REFINE_PATH}`, async (route: Route) => {
    count += 1;
    const request = JSON.parse(route.request().postData() ?? '{}') as {
      topics: { sentences: { cardIds: string[] }[] }[];
    };
    const topics = request.topics.map((topic) => [
      { text: REFINED_TEXT, cardIds: [...new Set(topic.sentences.flatMap((s) => s.cardIds))] },
    ]);
    await route.fulfill({ json: { ok: true, topics } });
  });
  return () => count;
}

/** 문서 가로 넘침(px) */
async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** 바로가기를 하나씩 눌러 그 칸 제목이 위에 붙은 줄 아래, 화면 안에 보이는지 본다 */
async function visitAll(page: Page, nav: Locator, links: readonly ResultSectionLink[]) {
  for (const link of links) {
    await nav.getByRole('link', { name: link.label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${link.anchor}$`));
    const heading = page.locator(`#${link.anchor}`);
    await expect(heading, link.label).toBeInViewport();
    await expect(nav).toBeInViewport();
    const navBox = await nav.boundingBox();
    const headingBox = await heading.boundingBox();
    expect(headingBox?.y ?? 0, link.label).toBeGreaterThanOrEqual(
      (navBox?.y ?? 0) + (navBox?.height ?? 0) - 1,
    );
  }
}

/** 화면에 있는 칸 제목(h2) id 차례 가운데 바로가기에 있는 것 */
async function headingOrder(page: Page, links: readonly ResultSectionLink[]): Promise<string[]> {
  const anchors = new Set(links.map((link) => link.anchor));
  const ids = await page
    .locator('main :is(h2, h3)[id]')
    .evaluateAll((nodes) => nodes.map((n) => n.id));
  return ids.filter((id) => anchors.has(id));
}

for (const mode of ['easy', 'expert'] as const) {
  test(`칸 바로가기 (${mode}): 칸 차례대로, 누르면 그 칸 제목이 위에 붙은 줄에 가리지 않고 보인다, 360px 넘침 없음`, async ({
    page,
  }) => {
    await refineDisabled(page);
    await openResult(page);
    if (mode === 'expert') await switchMode(page, '전문가 모드');
    const nav = page.getByRole('navigation', { name: '결과 칸 바로가기' });
    // 12월이라 다음 해의 운까지 있다 (T18.5)
    const topics = topicLinksOf({ year: 2026, thisYear: 2026, nextYear: 2027 });
    const links = resultSectionLinksOf(
      resultSectionsOf(mode, { luck: true, chat: CHAT_ON, stars: true }),
      mode,
      mode === 'easy' ? topics : undefined,
    );
    await expect(nav.getByRole('link')).toHaveText(links.map((link) => link.label));
    expect(await headingOrder(page, links)).toEqual(links.map((link) => link.anchor));
    await visitAll(page, nav, links);
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    await page.evaluate(() => {
      window.scrollTo(0, 0);
    });
    await page.screenshot({ path: `test-results/result-nav-${mode}-360.png` });
  });
}

/** 운 문단의 제목·연도·글 출처 */
async function expectYearTopic(topic: Locator, heading: string, year: string, source: string) {
  await expect(topic.getByRole('heading')).toHaveText(heading);
  await expect(topic).toHaveAttribute('data-year', year);
  await expect(topic).toHaveAttribute('data-source', source);
}

test('세운 연도를 바꾸면 주제별 풀이의 운 문단도 그해로 바뀌고, AI 다듬기는 다시 부르지 않는다', async ({
  page,
}) => {
  // AI 다듬기를 꺼 두면 처음부터 규칙 원문이고 요청이 없다 (T20.3)
  const source = REFINE_ON ? 'ai' : 'rule';
  const requests = await refineAll(page);
  await openResult(page);
  const section = page.getByRole('region', { name: '주제별 풀이' });
  await expect(section).toHaveAttribute('data-refine', REFINE_ON ? 'refined' : 'off');
  const topic = section.locator(YEAR_TOPIC);
  await expectYearTopic(topic, '올해 운 (2026년)', '2026', source);
  const select = page.getByLabel('보고 싶은 해');
  await select.selectOption(OTHER_YEAR);
  // 다른 해는 그해 규칙 원문, 원국 주제의 다듬은 글은 그대로. 다른 해를 '올해'라고 부르지 않는다 (T18.3)
  await expectYearTopic(topic, `${OTHER_YEAR}년 운`, OTHER_YEAR, 'rule');
  await expect(topic).not.toContainText('올해');
  await expect(topic).not.toContainText(REFINED_TEXT);
  await expect(section.locator('article[data-topic="personality"]')).toHaveAttribute(
    'data-source',
    source,
  );
  await expect(page.locator(`article[data-seun-year="${OTHER_YEAR}"]`)).toBeVisible();
  await topic.screenshot({
    path: 'test-results/result-year-topic-360.png',
    animations: 'disabled',
  });
  // 세운에서 운 문단으로, 운 문단에서 세운으로 바로 간다
  await page.getByRole('link', { name: '고른 해의 풀이 보기' }).click();
  await expect(topic.getByRole('heading')).toBeInViewport();
  await topic.getByRole('link', { name: '해 바꾸기' }).click();
  await expect(select).toBeInViewport();
  await select.selectOption('2026');
  await expectYearTopic(topic, '올해 운 (2026년)', '2026', source);
  expect(requests()).toBe(REFINE_ON ? 1 : 0);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('전문가 모드도 고른 해의 운 문단을 보이고, 해마다 문장이 다르다', async ({ page }) => {
  await refineDisabled(page);
  await openResult(page);
  await switchMode(page, '전문가 모드');
  const topic = page.locator(YEAR_TOPIC);
  const sentences = topic.locator('> p').first();
  await expectYearTopic(topic, '올해 운 (2026년)', '2026', 'rule');
  const current = await sentences.innerText();
  await page.getByLabel('보고 싶은 해').selectOption(OTHER_YEAR);
  await expectYearTopic(topic, `${OTHER_YEAR}년 운`, OTHER_YEAR, 'rule');
  await expect(sentences).not.toHaveText(current);
  // 모드를 바꿔도 고른 해는 그대로
  await switchMode(page, '쉬운 모드');
  await expectYearTopic(topic, `${OTHER_YEAR}년 운`, OTHER_YEAR, 'rule');
});

test('서비스 이름: 머리글·문서 제목·메타 정보에 코도사 (Q9)', async ({ page }) => {
  await refineDisabled(page);
  await page.goto('/');
  await expect(page).toHaveTitle('코도사 — 쉬운 말로 풀어 주는 사주');
  await expect(page.getByRole('banner').getByRole('link', { name: '코도사' })).toBeVisible();
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', '코도사');
  await expect(page.locator('meta[name="application-name"]')).toHaveAttribute('content', '코도사');
  await openResult(page);
  await expect(page).toHaveTitle('사주 풀이 — 코도사');
});
