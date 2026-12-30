import { allPlaces, searchPlaces } from '@yeoksul/engine';
import { describe, expect, it } from 'vitest';

import { placeHint, PROVINCE_CHOICES } from './place-choices';

/** 이름으로 찾은 첫째 곳의 도움말 */
function hintOf(query: string): string {
  return placeHint(searchPlaces(query)[0]);
}

describe('바로 고르는 시·도 (T18.10)', () => {
  it('시·도 16곳과 옛 광주광역시가 빠짐없이, 이름에 맞는 코드로 있다', () => {
    const codes = PROVINCE_CHOICES.map(({ code }) => code);
    const provinces = allPlaces().filter(({ district }) => district === null);
    expect(new Set(codes).size).toBe(17);
    expect(codes).toEqual(expect.arrayContaining(provinces.map(({ code }) => code)));
    for (const { text, code } of PROVINCE_CHOICES) {
      expect(searchPlaces(text)[0]?.code, text).toBe(code);
    }
  });
});

describe('출생지 도움말 (T18.10)', () => {
  it('넓게 골랐으면 시·군을 권하고, 아니면 경도를 보인다', () => {
    expect(placeHint(undefined)).toBe('시·도만 알아도 돼요');
    expect(hintOf('강원')).toBe('시·군까지 알면 더 정확해요');
    expect(hintOf('경북')).toBe('시·군까지 알면 더 정확해요 (울릉군은 꼭)');
    for (const query of ['서울', '수원', '종로구', '세종', '강릉']) {
      expect(hintOf(query)).toMatch(/^동경 \d{3}\.\d\d° \(진태양시 보정\)$/);
    }
  });
});
