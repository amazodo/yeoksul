/** 짧은 시간 요청 수 제한 (T5.7 남용 방지) */
import { describe, expect, it } from 'vitest';

import { clientKeyOf, createRateLimiter } from './rate-limit';

const WINDOW_MS = 60_000;

describe('요청 수 제한', () => {
  it('요청자별 상한을 넘으면 막고, 시간 창이 지나면 다시 받는다', () => {
    const limiter = createRateLimiter({ windowMs: WINDOW_MS, perClient: 2, total: 10 });
    expect([limiter.allow('a', 0), limiter.allow('a', 1), limiter.allow('a', 2)]).toEqual([
      true,
      true,
      false,
    ]);
    expect(limiter.allow('b', 3)).toBe(true);
    expect(limiter.allow('a', WINDOW_MS + 1)).toBe(true);
  });

  it('전체 상한을 넘으면 다른 요청자도 막는다', () => {
    const limiter = createRateLimiter({ windowMs: WINDOW_MS, perClient: 5, total: 2 });
    expect([limiter.allow('a', 0), limiter.allow('b', 0), limiter.allow('c', 0)]).toEqual([
      true,
      true,
      false,
    ]);
  });

  it('요청자 키는 프록시가 붙인 첫 주소, 없으면 unknown', () => {
    expect(clientKeyOf(new Headers({ 'x-forwarded-for': '203.0.113.7, 10.0.0.1' }))).toBe(
      '203.0.113.7',
    );
    expect(clientKeyOf(new Headers())).toBe('unknown');
  });
});
