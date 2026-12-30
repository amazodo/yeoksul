/**
 * 화면의 주소와 이름. 서버 페이지도 쓰므로 screens.ts와 나눈다: 서버가 screens.ts를 읽으면
 * 거기서 부르는 결과 화면 코드가 페이지의 첫 JS에 통째로 들어간다.
 */
import { SERVICE_NAME, SERVICE_TAGLINE } from '@/lib/site';

/** 첫 화면 주소 */
export const HOME_PATH = '/';
/** 결과 화면 주소 */
export const RESULT_PATH = '/saju';
/** 결과 화면 이름 */
export const RESULT_TITLE = '사주 풀이';
/** 궁합 화면 주소 (T10.5). 누구의 사주인지는 주소에 넣지 않는다 (FR-GH-09) */
export const GUNGHAP_PATH = '/gunghap';
/** 궁합 화면 이름 */
export const GUNGHAP_TITLE = '궁합';
/** 이름 풀이 화면 주소 (T11.4). 이름은 주소에 넣지 않는다 (FR-NM-07) */
export const NAMING_PATH = '/naming';
/** 이름 풀이 화면 이름 */
export const NAMING_TITLE = '작명·이름 풀이';
/** 주역 점 화면 주소 (T12.4) */
export const ICHING_PATH = '/iching';
/** 주역 점 화면 이름 */
export const ICHING_TITLE = '주역 점';
/** 날 고르기 화면 주소 (T13.4) */
export const DAYPICK_PATH = '/days';
/** 날 고르기 화면 이름 */
export const DAYPICK_TITLE = '날 고르기';
/** 자미두수 화면 주소 (T14.4) */
export const ZIWEI_PATH = '/ziwei';
/** 자미두수 화면 이름 */
export const ZIWEI_TITLE = '자미두수';
/** 집 살펴보기 화면 주소 (T15.3) */
export const HOUSE_PATH = '/house';
/** 집 살펴보기 화면 이름 */
export const HOUSE_TITLE = '집 살펴보기';

/** 방향 고르기 화면 주소 (T19.1) */
export const WAYS_PATH = '/ways';
/** 방향 고르기 화면 이름 */
export const WAYS_TITLE = '방향 고르기';

/** 첫 화면이 아닌 화면의 이름 */
const SCREEN_TITLES: ReadonlyMap<string, string> = new Map([
  [RESULT_PATH, RESULT_TITLE],
  [GUNGHAP_PATH, GUNGHAP_TITLE],
  [NAMING_PATH, NAMING_TITLE],
  [ICHING_PATH, ICHING_TITLE],
  [DAYPICK_PATH, DAYPICK_TITLE],
  [ZIWEI_PATH, ZIWEI_TITLE],
  [HOUSE_PATH, HOUSE_TITLE],
  [WAYS_PATH, WAYS_TITLE],
]);

/** 주소에 맞는 문서 제목 (layout.tsx의 metadata와 같은 꼴) */
export function documentTitleOf(path: string): string {
  const title = SCREEN_TITLES.get(path);
  return title === undefined
    ? `${SERVICE_NAME} — ${SERVICE_TAGLINE}`
    : `${title} — ${SERVICE_NAME}`;
}
