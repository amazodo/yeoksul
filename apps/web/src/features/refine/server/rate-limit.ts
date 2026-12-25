/**
 * 짧은 시간 요청 수 제한 (T5.7 남용 방지, 서버 전용). 서버 메모리에만 두고 저장·로그하지 않는다.
 * 한 서버 인스턴스 안에서만 센다. 월 지출은 Console 작업 공간 한도가 마지막으로 막는다.
 */

/** 제한 설정 */
export interface RateLimitOptions {
  /** 세는 시간 창 (밀리초) */
  readonly windowMs: number;
  /** 한 요청자가 창 안에 보낼 수 있는 수 */
  readonly perClient: number;
  /** 모든 요청자를 합쳐 창 안에 받을 수 있는 수 */
  readonly total: number;
}

/** 요청 수 제한기 */
export interface RateLimiter {
  /** 이 요청을 받으면 true (받은 것으로 센다) */
  allow(clientKey: string, nowMs: number): boolean;
}

/** 시간 창 밖의 기록을 버린다 */
function recent(times: readonly number[], nowMs: number, windowMs: number): number[] {
  return times.filter((time) => nowMs - time < windowMs);
}

/** 미끄러지는 시간 창으로 요청자별·전체 요청 수를 센다 */
export function createRateLimiter(options: RateLimitOptions): RateLimiter {
  const byClient = new Map<string, number[]>();
  let all: number[] = [];
  return {
    allow(clientKey, nowMs) {
      all = recent(all, nowMs, options.windowMs);
      const mine = recent(byClient.get(clientKey) ?? [], nowMs, options.windowMs);
      // 오래된 요청자는 지워 메모리가 늘지 않게 한다
      for (const [key, times] of byClient) {
        if (recent(times, nowMs, options.windowMs).length === 0) byClient.delete(key);
      }
      if (mine.length >= options.perClient || all.length >= options.total) {
        if (mine.length > 0) byClient.set(clientKey, mine);
        return false;
      }
      byClient.set(clientKey, [...mine, nowMs]);
      all.push(nowMs);
      return true;
    },
  };
}

/** 요청자 키: 프록시가 붙인 첫 주소 (메모리 안에서만 쓰고 남기지 않는다) */
export function clientKeyOf(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded !== undefined && forwarded.length > 0
    ? forwarded
    : (headers.get('x-real-ip') ?? 'unknown');
}
