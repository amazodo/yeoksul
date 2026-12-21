import { describe, expect, it } from 'vitest';

import { resolveLocalTime } from '../time/timezone';
import { sajuClockOf } from '../time/true-solar-time';
import {
  allPlaces,
  birthPlaceOf,
  DEFAULT_PLACE_SEARCH_LIMIT,
  findPlaceByCode,
  searchPlaces,
} from './birthplace';

const MINUTE_MS = 60_000;

/** 검색 결과의 표시 이름들 */
function labels(query: string, limit?: number): string[] {
  return searchPlaces(query, limit).map((place) => place.label);
}

describe('출생지 좌표 표 (DV-D30)', () => {
  it('시·도 16곳과 시·군·구 255곳, 행정구역코드가 겹치지 않는다', () => {
    const places = allPlaces();
    expect(places.filter((place) => place.district === null)).toHaveLength(16);
    expect(places.filter((place) => place.district !== null)).toHaveLength(255);
    expect(new Set(places.map((place) => place.code)).size).toBe(places.length);
  });

  it('경위도는 국내 범위이고 소수 여섯째 자리까지 담는다 (PLAN: 둘째 자리 이상)', () => {
    for (const place of allPlaces()) {
      expect(place.longitude).toBeGreaterThan(124);
      expect(place.longitude).toBeLessThan(132);
      expect(place.latitude).toBeGreaterThan(33);
      expect(place.latitude).toBeLessThan(39);
      expect(Math.abs(place.longitude * 1e6 - Math.round(place.longitude * 1e6))).toBeLessThan(
        1e-6,
      );
    }
    expect(findPlaceByCode('1111000000')?.longitude).toBe(126.981642);
  });
});

describe('출생지 검색 (FR-IN-04)', () => {
  it('시·군·구 이름이 같으면 시·도 구분 없이 모두, 행정구역코드 순 (인천 중구는 2026-07 개편으로 없음)', () => {
    expect(labels('중구')).toEqual([
      '서울특별시 중구',
      '부산광역시 중구',
      '대구광역시 중구',
      '대전광역시 중구',
      '울산광역시 중구',
    ]);
  });

  it('시·도만 쓰면 시·도 대표 좌표가 먼저, 기본 최대 20개', () => {
    const result = labels('서울');
    expect(result[0]).toBe('서울특별시');
    expect(result).toHaveLength(DEFAULT_PLACE_SEARCH_LIMIT);
    expect(labels('서울', 100)).toHaveLength(26);
    expect(labels('서울시')[0]).toBe('서울특별시');
  });

  it('구가 있는 시는 시 이름, 구 이름, 붙여 쓴 이름 모두로 찾는다', () => {
    expect(labels('수원')).toEqual([
      '경기도 수원시 장안구',
      '경기도 수원시 권선구',
      '경기도 수원시 팔달구',
      '경기도 수원시 영통구',
    ]);
    expect(labels('장안구')).toEqual(['경기도 수원시 장안구']);
    expect(labels('수원시장안구')).toEqual(['경기도 수원시 장안구']);
    expect(labels('수원시 장안구')).toEqual(['경기도 수원시 장안구']);
  });

  it('시·도 줄임말·옛 이름: 충북, 전라북도, 강원도, 광주(전남광주통합특별시)', () => {
    expect(labels('충북 청주')).toHaveLength(4);
    expect(labels('전라북도 전주')).toEqual([
      '전북특별자치도 전주시 완산구',
      '전북특별자치도 전주시 덕진구',
    ]);
    expect(labels('강원도 춘천')).toEqual(['강원특별자치도 춘천시']);
    expect(labels('광주 동구')).toEqual(['전남광주통합특별시 동구']);
    expect(labels('광주광역시 광산구')).toEqual(['전남광주통합특별시 광산구']);
  });

  it('시·군·구 이름이 맞는 곳을 시·도만 맞는 곳보다 앞에 둔다', () => {
    expect(labels('광주')[0]).toBe('경기도 광주시');
    expect(labels('제주')[0]).toBe('제주특별자치도 제주시');
  });

  it('빈 검색어·없는 이름·0개 제한은 빈 목록', () => {
    expect(labels('')).toEqual([]);
    expect(labels('   ')).toEqual([]);
    expect(labels('평양')).toEqual([]);
    expect(labels('서울', 0)).toEqual([]);
  });
});

describe('출생지 → 진태양시 (T1.7 연결)', () => {
  it('서울 종로구 2000-06-15 12:00 → 11:27, 보정 (126.981642 − 135) × 4분', () => {
    const place = findPlaceByCode('1111000000');
    if (place === undefined) throw new Error('종로구 없음');
    const birthPlace = birthPlaceOf(place);
    expect(birthPlace).toEqual({ region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 });
    const resolved = resolveLocalTime({ year: 2000, month: 6, day: 15, hour: 12, minute: 0 });
    if (!resolved.ok) throw new Error(resolved.error.code);
    const clock = sajuClockOf(resolved.value.instant, birthPlace.longitude, 'longitude');
    expect(clock.correctionMilliseconds).toBe(Math.round((126.981642 - 135) * 4 * MINUTE_MS));
    expect(clock.local).toEqual({ year: 2000, month: 6, day: 15, hour: 11, minute: 27 });
  });
});
