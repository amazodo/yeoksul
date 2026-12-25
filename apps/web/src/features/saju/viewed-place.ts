import {
  birthTimeZoneOf,
  KOREA_TIME_ZONE,
  type BirthPlace,
  type TimeZoneTable,
} from '@yeoksul/engine';

/** 결과 화면이 보여 주는 출생지의 시간대 (입력 전에는 국내) */
let viewedZone: TimeZoneTable = KOREA_TIME_ZONE;

/**
 * 결과 화면이 보여 줄 출생지를 정한다 (T6.4). 입력을 정하는 동작에서 한 번 부르고 렌더링 중에는 부르지 않는다.
 * 절입·경계·교운 시각을 출생지 시계로 보여 주려고 쓴다 (해외 출생이면 그 나라 시계).
 */
export function setViewedPlace(place: BirthPlace): void {
  viewedZone = birthTimeZoneOf(place);
}

/** 절입·경계·교운 시각을 보여 줄 출생지 시계 */
export function viewedTimeZone(): TimeZoneTable {
  return viewedZone;
}
