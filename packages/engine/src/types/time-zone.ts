/**
 * 출생지 시간대의 표준시·서머타임 전이 표 (D4: 계산에 런타임 Intl을 쓰지 않는다).
 * 국내는 tzdata Asia/Seoul 표(T1.6), 해외는 zone1970.tab 시간대 표(T6.4)나 직접 정한 고정 오프셋이다.
 */
export interface TimeZoneTable {
  /** IANA 시간대 이름 (예: Asia/Seoul) 또는 직접 정한 표준시 (예: UTC+08:00) */
  readonly id: string;
  /** 첫 전이 전의 UTC 오프셋 (초) */
  readonly initialOffsetSeconds: number;
  /** 전이마다 [전이 순간(유닉스 초), 전이 후 UTC 오프셋(초), 전이 후 서머타임 보정량(초, 0이면 표준시)] */
  readonly transitions: readonly (readonly [number, number, number])[];
  /** 근거 자료 ID (resource 자료 목록). 직접 정한 표준시면 빈 배열 */
  readonly sources: readonly string[];
}

/**
 * 생성된 해외 시간대 한 줄 (generated/world-time-zones.ts):
 * [이름, 나라 코드(공백 구분), 대표 도시 위도, 경도, 설명(영어), 한국어 일반 이름, 첫 오프셋(초),
 *  오프셋 목록('오프셋:보정량'을 공백으로), 전이(앞 전이와의 초 차이를 36진수로 쓰고 끝 글자에 오프셋 목록 번호)]
 */
export type WorldZoneRecord = readonly [
  id: string,
  countries: string,
  latitude: number,
  longitude: number,
  comment: string,
  genericName: string,
  initialOffsetSeconds: number,
  offsets: string,
  transitions: string,
];
