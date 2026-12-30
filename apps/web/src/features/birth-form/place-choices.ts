/**
 * 출생지를 넓게 고르기 (FR-IN-04, T18.10): 출생지 칸을 누르면 바로 뜨는 시·도와,
 * 고른 곳이 넓어 시·군까지 알면 더 정확해지는지
 */
import { longitudeSpanMinutes, type PlaceEntry } from '@yeoksul/engine';

/** 바로 고르는 시·도 하나 */
export interface ProvinceChoice {
  /** 흔히 부르는 짧은 이름 */
  readonly text: string;
  readonly code: string;
}

/** 시·도 17곳. 광주는 전남과 합쳐졌지만 따로 고르게 둔다 */
export const PROVINCE_CHOICES: readonly ProvinceChoice[] = [
  { text: '서울', code: '1100000000' },
  { text: '부산', code: '2600000000' },
  { text: '대구', code: '2700000000' },
  { text: '인천', code: '2800000000' },
  { text: '광주', code: '1220000000' },
  { text: '대전', code: '3000000000' },
  { text: '울산', code: '3100000000' },
  { text: '세종', code: '3600000000' },
  { text: '경기', code: '4100000000' },
  { text: '강원', code: '5100000000' },
  { text: '충북', code: '4300000000' },
  { text: '충남', code: '4400000000' },
  { text: '전북', code: '5200000000' },
  { text: '전남', code: '1200000000' },
  { text: '경북', code: '4700000000' },
  { text: '경남', code: '4800000000' },
  { text: '제주', code: '5000000000' },
];

/** 지역 안에서 사주 시계가 이만큼(분) 넘게 달라지면 넓게 고른 것으로 본다. 서울·부산과 시는 1분이 안 된다 */
const WIDE_REACH_MINUTES = 1;

/** 경도를 보여 줄 소수 자릿수 */
const LONGITUDE_DIGITS = 2;

/** 울릉군이 든 시·도 */
const ULLEUNG_PROVINCE = '경상북도';

/** 지역 안에서 달라지는 폭(분)이 넓은지 */
export function isWideReach(placeReachMinutes: number): boolean {
  return placeReachMinutes >= WIDE_REACH_MINUTES;
}

/** 출생지 이름표 옆의 도움말. 넓게 골랐으면 시·군을 권하고, 아니면 계산에 쓰는 경도 */
export function placeHint(place: PlaceEntry | undefined): string {
  if (place === undefined) return '시·도만 알아도 돼요';
  if (!isWideReach(longitudeSpanMinutes(place.longitudeReach))) {
    return `동경 ${place.longitude.toFixed(LONGITUDE_DIGITS)}° (진태양시 보정)`;
  }
  // 울릉군은 뭍에서 멀어 경상북도의 폭에 들지 않는다
  const island = place.province === ULLEUNG_PROVINCE ? ' (울릉군은 꼭)' : '';
  return `시·군까지 알면 더 정확해요${island}`;
}
