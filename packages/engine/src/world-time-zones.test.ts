import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { calculateDaeun } from './luck';
import { calculateSaju } from './saju';
import { fixedOffsetTimeZone, resolveLocalTime, utcOffsetAt } from './time';
import type { BirthInput, LocalDateTime, TimeZoneTable } from './types';
import {
  currentStandardOffsetSeconds,
  findWorldCountry,
  findWorldZone,
  worldCountries,
  worldTimeZoneTable,
  worldZonesOf,
} from './world-time-zones';

const TRANSITIONS_CSV = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../data/reference/timezone-world/transitions.csv',
);
const HOUR = 3600;

/** 시간대 표 (없으면 테스트 실패) */
function table(id: string): TimeZoneTable {
  const found = worldTimeZoneTable(id);
  if (found === undefined) throw new Error(`시간대가 없습니다: ${id}`);
  return found;
}

/** 현지 시각을 그 시간대로 해석한다 */
function resolveIn(id: string, local: LocalDateTime) {
  const result = resolveLocalTime(local, table(id));
  if (!result.ok) throw new Error(result.error.code);
  return result.value;
}

const noon = (year: number, month: number, day: number): LocalDateTime => ({
  year,
  month,
  day,
  hour: 12,
  minute: 0,
});

describe('해외 시간대 목록 (zone1970.tab)', () => {
  it('나라 목록은 한국어 이름이고 한국은 뺀다', () => {
    expect(findWorldCountry('US')?.name).toBe('미국');
    expect(findWorldCountry('JP')?.name).toBe('일본');
    expect(findWorldCountry('KR')).toBeUndefined();
    expect(worldCountries().length).toBeGreaterThan(200);
  });

  it('나라를 고르면 그 나라의 시간대가 대표 도시와 함께 나온다', () => {
    const us = worldZonesOf('US');
    expect(us[0]).toMatchObject({ id: 'America/New_York', city: 'New York' });
    expect(us[0]?.longitude).toBeCloseTo(-74.0064, 4);
    expect(us.map((zone) => zone.id)).toContain('America/Los_Angeles');
    expect(worldZonesOf('JP').map((zone) => zone.id)).toEqual(['Asia/Tokyo']);
  });

  it('1970년 이후 같은 시각인 지역은 합쳐진 시간대를 따른다 (네덜란드 → 브뤼셀, 하얼빈 없음)', () => {
    expect(worldZonesOf('NL').map((zone) => zone.id)).toEqual(['Europe/Brussels']);
    expect(findWorldZone('Asia/Harbin')).toBeUndefined();
    expect(worldZonesOf('CN').map((zone) => zone.id)).toEqual(['Asia/Shanghai', 'Asia/Urumqi']);
  });

  it('목록에 지금 표준시를 보여 준다', () => {
    expect(currentStandardOffsetSeconds('America/New_York')).toBe(-5 * HOUR);
    expect(currentStandardOffsetSeconds('Asia/Kolkata')).toBe(5.5 * HOUR);
    expect(currentStandardOffsetSeconds('Nowhere/City')).toBeUndefined();
  });
});

describe('해외 시간대 전이 표', () => {
  it('줄여 쓴 표를 풀면 원본 CSV의 모든 전이와 같다', () => {
    const [, ...lines] = readFileSync(TRANSITIONS_CSV, 'utf8').trim().split('\n');
    const byZone = new Map<string, string[]>();
    for (const line of lines) {
      const [zoneId = '', instant = '', , after, dst] = line.split(',');
      const row = `${String(Date.parse(instant) / 1000)},${after ?? ''},${dst ?? ''}`;
      byZone.set(zoneId, [...(byZone.get(zoneId) ?? []), row]);
    }
    for (const [zoneId, rows] of byZone) {
      expect(table(zoneId).transitions.map((item) => item.join(','))).toEqual(rows);
    }
    expect(lines.length).toBe(25_125);
  });

  it.each([
    ['Asia/Tokyo', noon(1950, 7, 1), 10 * HOUR, true],
    ['Asia/Shanghai', noon(1988, 7, 1), 9 * HOUR, true],
    ['America/Los_Angeles', noon(1943, 7, 1), -7 * HOUR, false],
    ['Asia/Kolkata', noon(1943, 7, 1), 6.5 * HOUR, false],
    ['America/Sao_Paulo', noon(1990, 1, 15), -2 * HOUR, true],
    ['Australia/Sydney', noon(1980, 1, 15), 11 * HOUR, true],
    ['Europe/London', noon(1944, 7, 1), 2 * HOUR, true],
    ['America/New_York', noon(2026, 1, 15), -5 * HOUR, false],
  ] as const)('%s %o: 과거 서머타임·전시 시간', (id, local, offsetSeconds, isDst) => {
    expect(resolveIn(id, local)).toMatchObject({ offsetSeconds, isDst, sources: ['DV-D51'] });
  });

  it('1년 넘게 이어진 전시 시간은 오프셋은 맞고 보정량은 이듬해 겨울 기준이다 (meta 불일치 기록)', () => {
    // 미국 1942~1945, 인도 1942~1945: 전시 시간이 겨울에도 이어져 표준시로 잡힌다
    expect(resolveIn('America/Los_Angeles', noon(1944, 1, 15))).toMatchObject({
      offsetSeconds: -7 * HOUR,
      dstSeconds: 0,
    });
    // 영국 1944 이중 서머타임(+2): 겨울에도 +1이라 보정량은 1시간
    expect(resolveIn('Europe/London', noon(1944, 7, 1)).dstSeconds).toBe(HOUR);
  });

  it('서머타임으로 건너뛴 시각: 전이 전 오프셋이 기본, 바뀐 오프셋이 대안', () => {
    const skipped = resolveIn('America/New_York', {
      year: 2021,
      month: 3,
      day: 14,
      hour: 2,
      minute: 30,
    });
    expect(skipped.offsetSeconds).toBe(-5 * HOUR);
    expect(skipped.alternatives).toMatchObject([{ reason: 'skipped', offsetSeconds: -4 * HOUR }]);
  });

  it('서머타임이 끝나 두 번 있는 시각: 앞 순간이 기본, 뒤 순간이 대안', () => {
    const repeated = resolveIn('America/New_York', {
      year: 2021,
      month: 11,
      day: 7,
      hour: 1,
      minute: 30,
    });
    expect(repeated.offsetSeconds).toBe(-4 * HOUR);
    expect(repeated.alternatives).toMatchObject([{ reason: 'repeated', offsetSeconds: -5 * HOUR }]);
    const gap =
      (repeated.alternatives[0]?.instant.epochMilliseconds ?? 0) -
      repeated.instant.epochMilliseconds;
    expect(gap).toBe(HOUR * 1000);
  });

  it('해외 시간대에는 국내 출처 불일치 대안을 붙이지 않는다', () => {
    const tokyo = resolveIn('Asia/Tokyo', noon(1952, 7, 1));
    expect(tokyo.alternatives).toEqual([]);
    expect(tokyo.sources).toEqual(['DV-D51']);
  });
});

describe('직접 정한 표준시', () => {
  it('서머타임 없이 늘 같은 오프셋이고 이름은 UTC±hh:mm', () => {
    const zone = fixedOffsetTimeZone(8 * HOUR);
    expect(zone.id).toBe('UTC+08:00');
    expect(fixedOffsetTimeZone(-3.5 * HOUR).id).toBe('UTC−03:30');
    const result = resolveLocalTime(noon(1930, 7, 1), zone);
    expect(result.ok && result.value).toMatchObject({
      offsetSeconds: 8 * HOUR,
      isDst: false,
      alternatives: [],
      sources: [],
    });
    expect(utcOffsetAt({ epochMilliseconds: 0 }, zone).offsetSeconds).toBe(8 * HOUR);
  });

  it('정수 초가 아니면 오류', () => {
    expect(() => fixedOffsetTimeZone(0.5)).toThrow(RangeError);
  });
});

describe('해외 출생 사주 계산', () => {
  const newYork: BirthInput = {
    date: { calendar: 'solar', year: 1990, month: 6, day: 15 },
    time: { known: true, hour: 14, minute: 30 },
    sex: 'female',
    place: {
      region: 'overseas',
      name: '미국 · New York',
      country: 'US',
      zoneId: 'America/New_York',
      longitude: -74.0064,
      timeZone: table('America/New_York'),
    },
  };
  /** 같은 UTC 순간(1990-06-15 18:30Z)의 국내 입력: 1990-06-16 03:30 KST */
  const seoul: BirthInput = {
    ...newYork,
    date: { calendar: 'solar', year: 1990, month: 6, day: 16 },
    time: { known: true, hour: 3, minute: 30 },
    place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.98 },
  };

  it('UTC 순간이 같으면 연주·월주가 같고, 시주는 출생지 경도의 진태양시로 정한다', () => {
    const overseas = calculateSaju(newYork);
    const domestic = calculateSaju(seoul);
    if (!overseas.ok || !domestic.ok) throw new Error('계산 실패');
    expect(overseas.result.pillars.year).toEqual(domestic.result.pillars.year);
    expect(overseas.result.pillars.month).toEqual(domestic.result.pillars.month);
    // 18:30Z − 74.0064° × 4분 ≈ 13:34 지방평균태양시 → 未시
    expect(overseas.result.pillars.hour?.branch).toBe('未');
    const standard = overseas.result.trace.find((step) => step.step === 'standard-time');
    expect(standard?.detail).toContain('zone=America/New_York');
    expect(standard?.offsetMinutes).toBe(-300);
  });

  it('대운도 출생지 시간대로 센다', () => {
    const daeun = calculateDaeun(newYork);
    const domestic = calculateDaeun(seoul);
    if (!daeun.ok || !domestic.ok) throw new Error('대운 계산 실패');
    expect(daeun.value.primary.start.direction).toBe(domestic.value.primary.start.direction);
    expect(daeun.value.primary.start.startAge).toBe(domestic.value.primary.start.startAge);
  });

  it('건너뛴 시각의 해외 출생은 대안 해석을 경계 후보로 낸다', () => {
    const outcome = calculateSaju({
      ...newYork,
      date: { calendar: 'solar', year: 2021, month: 3, day: 14 },
      time: { known: true, hour: 2, minute: 30 },
    });
    if (!outcome.ok) throw new Error('계산 실패');
    const standard = outcome.result.trace.find((step) => step.step === 'standard-time');
    expect(standard?.detail).toContain('alternatives=skipped');
  });
});
