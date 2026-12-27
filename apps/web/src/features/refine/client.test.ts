/**
 * 브라우저에서 다듬기 부르기 (T5.7): 같은 원문은 세션 저장소의 결과를 다시 쓰고,
 * 실패(네트워크·시간 초과·모양 이상)는 던지지 않고 까닭으로 돌려준다 → 규칙 원문 표시.
 */
import { describe, expect, it } from 'vitest';

import { fetchRefined, hashText, type RefineTransport } from './client';
import { REFINE_PATH, type RefineRequest } from './contract';

const REQUEST: RefineRequest = {
  topics: [{ topic: 'health', sentences: [{ text: '다섯 기운이 고루 있어요.', cardIds: ['h1'] }] }],
};
const OK = { ok: true, topics: [[{ text: '다섯 기운이 고르게 있어요.', cardIds: ['h1'] }]] };

/** 메모리 저장소 */
function memoryStorage() {
  const items = new Map<string, string>();
  return {
    items,
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  };
}

/** 정해진 응답을 돌려주는 가짜 fetch와 부른 기록 */
function transportOf(reply: () => Promise<Response>) {
  const calls: { url: string; init: RequestInit | undefined }[] = [];
  const storage = memoryStorage();
  const fetcher = ((url: string, init?: RequestInit) => {
    calls.push({ url, init });
    return reply();
  }) as typeof fetch;
  const transport: RefineTransport = { fetcher, storage, failures: new Map() };
  return { transport, calls, storage };
}

describe('다듬기 부르기', () => {
  it('POST로 요청 본문만 보내고, 성공하면 세션 저장소에 두어 다시 부르지 않는다', async () => {
    const { transport, calls, storage } = transportOf(() => Promise.resolve(Response.json(OK)));
    expect(await fetchRefined(REQUEST, transport)).toEqual(OK);
    expect(await fetchRefined(REQUEST, transport)).toEqual(OK);
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({
      url: REFINE_PATH,
      init: { method: 'POST', body: JSON.stringify(REQUEST) },
    });
    expect([...storage.items.keys()]).toEqual([
      `yeoksul:refine:${hashText(JSON.stringify(REQUEST))}`,
    ]);
  });

  it('잠깐의 실패는 다음에 다시 부르고, 오래갈 실패(월 한도 등)는 페이지 메모리에 둔다', async () => {
    const busy = transportOf(() =>
      Promise.resolve(Response.json({ ok: false, reason: 'busy' }, { status: 503 })),
    );
    await fetchRefined(REQUEST, busy.transport);
    await fetchRefined(REQUEST, busy.transport);
    expect(busy.calls).toHaveLength(2);
    const limited = { ok: false, reason: 'spend-limit' };
    const spend = transportOf(() => Promise.resolve(Response.json(limited, { status: 503 })));
    expect(await fetchRefined(REQUEST, spend.transport)).toEqual(limited);
    expect(await fetchRefined(REQUEST, spend.transport)).toEqual(limited);
    expect(spend.calls).toHaveLength(1);
    expect(spend.storage.items.size).toBe(0);
  });

  it('네트워크 오류·시간 초과·모양 이상은 까닭으로 돌려준다', async () => {
    const offline = transportOf(() => Promise.reject(new TypeError('Failed to fetch')));
    expect(await fetchRefined(REQUEST, offline.transport)).toEqual({
      ok: false,
      reason: 'upstream',
    });
    const slow = transportOf(() =>
      Promise.reject(new DOMException('signal timed out', 'TimeoutError')),
    );
    expect(await fetchRefined(REQUEST, slow.transport)).toEqual({ ok: false, reason: 'timeout' });
    const odd = transportOf(() => Promise.resolve(Response.json({ hello: 'world' })));
    expect(await fetchRefined(REQUEST, odd.transport)).toEqual({ ok: false, reason: 'upstream' });
    const html = transportOf(() => Promise.resolve(new Response('<html></html>', { status: 502 })));
    expect(await fetchRefined(REQUEST, html.transport)).toEqual({ ok: false, reason: 'upstream' });
  });

  it('Vercel 방화벽이 막은 429(앱과 다른 모양)는 요청 수 제한으로 읽고, 다음에 다시 부른다 (T8.6)', async () => {
    const firewall = { error: { code: '429', message: 'Too Many Requests' } };
    const waf = transportOf(() => Promise.resolve(Response.json(firewall, { status: 429 })));
    expect(await fetchRefined(REQUEST, waf.transport)).toEqual({
      ok: false,
      reason: 'rate-limited',
    });
    await fetchRefined(REQUEST, waf.transport);
    expect(waf.calls).toHaveLength(2);
  });

  it('해시는 같은 글에 같고 다른 글에 다르다', () => {
    expect(hashText('가')).toBe(hashText('가'));
    expect(hashText('가')).not.toBe(hashText('나'));
  });
});
