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
import { ULLEUNG_CODE } from './places';

const MINUTE_MS = 60_000;

/** 검색 결과의 표시 이름들 */
function labels(query: string, limit?: number): string[] {
  return searchPlaces(query, limit).map((place) => place.label);
}

describe('출생지 좌표 표 (DV-D30)', () => {
  it('시·도 16곳과 시·군·구 255곳, 넓게 고르는 시 14곳. 행정구역코드가 겹치지 않는다', () => {
    const places = allPlaces();
    const wide = places.filter((place) => place.district !== null && place.longitudeReach > 0);
    expect(places.filter((place) => place.district === null)).toHaveLength(16);
    expect(places.filter((place) => place.district !== null)).toHaveLength(255 + 14);
    expect(wide.map((place) => place.district)).toEqual([
      '광주',
      '수원시',
      '성남시',
      '안양시',
      '부천시',
      '안산시',
      '고양시',
      '용인시',
      '화성시',
      '청주시',
      '천안시',
      '포항시',
      '창원시',
      '전주시',
    ]);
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

describe('넓게 고르는 곳의 가운데 (T18.10)', () => {
  it('시·도와 시의 좌표는 그 안 시·군·구의 가운데이고, 어디든 동서 끝 안에 든다', () => {
    const districts = allPlaces().filter(({ district }) => district !== null);
    for (const area of allPlaces().filter(({ longitudeReach }) => longitudeReach > 0)) {
      const inside = districts.filter(
        ({ code, province, label }) =>
          code !== ULLEUNG_CODE &&
          province === area.province &&
          (area.district === null || label.startsWith(`${area.label} `)),
      );
      const offsets = inside.map(({ longitude }) => longitude - area.longitude);
      if (area.district === '광주') continue;
      expect(inside.length).toBeGreaterThan(1);
      expect(Math.max(...offsets)).toBeCloseTo(area.longitudeReach, 5);
      expect(Math.min(...offsets)).toBeCloseTo(-area.longitudeReach, 5);
    }
  });

  it('강원은 가운데에서 동서로 4분 안, 서울은 1분 안. 세종은 나뉜 곳이 없다', () => {
    const minutesOf = (query: string) => (searchPlaces(query)[0]?.longitudeReach ?? NaN) * 4;
    expect(minutesOf('강원')).toBeGreaterThan(3);
    expect(minutesOf('강원')).toBeLessThan(4);
    expect(minutesOf('서울')).toBeLessThan(1);
    expect(minutesOf('수원')).toBeLessThan(1);
    expect(minutesOf('세종')).toBe(0);
    expect(minutesOf('울릉군')).toBe(0);
  });

  it('옛 광주광역시는 구 다섯 곳의 가운데', () => {
    const [gwangju] = searchPlaces('광주광역시');
    expect(gwangju?.label).toBe('전남광주통합특별시 광주');
    const longitudes = ['동구', '서구', '남구', '북구', '광산구'].map(
      (district) => searchPlaces(`광주 ${district}`)[0]?.longitude ?? NaN,
    );
    const middle = (Math.min(...longitudes) + Math.max(...longitudes)) / 2;
    expect(gwangju?.longitude).toBeCloseTo(middle, 5);
  });

  it('넓게 골랐을 때만 동서 끝까지의 경도를 계산에 넘긴다', () => {
    const birthPlaceFrom = (query: string) => {
      const [place] = searchPlaces(query);
      if (place === undefined) throw new Error(query);
      return birthPlaceOf(place);
    };
    expect(birthPlaceFrom('강원').longitudeReach).toBeGreaterThan(0.5);
    expect(birthPlaceFrom('강릉')).not.toHaveProperty('longitudeReach');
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

  it('시·도만 쓰면 시·도 전체가 먼저, 기본 최대 20개', () => {
    const result = labels('서울');
    expect(result[0]).toBe('서울특별시');
    expect(result).toHaveLength(DEFAULT_PLACE_SEARCH_LIMIT);
    expect(labels('서울', 100)).toHaveLength(26);
    expect(labels('서울시')[0]).toBe('서울특별시');
  });

  it('구가 있는 시는 시 이름, 구 이름, 붙여 쓴 이름 모두로 찾는다. 시 전체가 먼저', () => {
    expect(labels('수원')).toEqual([
      '경기도 수원시',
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
    expect(labels('충북 청주')).toHaveLength(1 + 4);
    expect(labels('전라북도 전주')).toEqual([
      '전북특별자치도 전주시',
      '전북특별자치도 전주시 완산구',
      '전북특별자치도 전주시 덕진구',
    ]);
    expect(labels('강원도 춘천')).toEqual(['강원특별자치도 춘천시']);
    expect(labels('광주 동구')).toEqual(['전남광주통합특별시 동구']);
    expect(labels('광주광역시 광산구')).toEqual(['전남광주통합특별시 광산구']);
  });

  it('시·도 이름을 앞부터 치면 시·도 전체가 먼저, 부산진구·제주시는 그다음', () => {
    expect(labels('부산').slice(0, 2)).toEqual(['부산광역시', '부산광역시 부산진구']);
    expect(labels('제주').slice(0, 2)).toEqual(['제주특별자치도', '제주특별자치도 제주시']);
    expect(labels('제주시')[0]).toBe('제주특별자치도 제주시');
  });

  it('시·군·구 이름이 맞는 곳을 시·도만 맞는 곳보다 앞에 둔다', () => {
    expect(labels('광주').slice(0, 2)).toEqual(['전남광주통합특별시 광주', '경기도 광주시']);
    expect(labels('광주시').slice(0, 2)).toEqual(['전남광주통합특별시 광주', '경기도 광주시']);
    expect(labels('경기 광주')).toEqual(['경기도 광주시']);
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
