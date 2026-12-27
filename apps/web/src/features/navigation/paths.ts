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
export const RESULT_TITLE = '사주 원국';

/** 주소에 맞는 문서 제목 (layout.tsx의 metadata와 같은 꼴) */
export function documentTitleOf(path: string): string {
  return path === RESULT_PATH
    ? `${RESULT_TITLE} — ${SERVICE_NAME}`
    : `${SERVICE_NAME} — ${SERVICE_TAGLINE}`;
}
