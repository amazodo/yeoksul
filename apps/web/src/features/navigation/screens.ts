/**
 * 화면 전환: 첫 화면(/)·결과 화면(/saju)·궁합(/gunghap)·이름 풀이(/naming)·주역 점(/iching)·날 고르기(/days)·자미두수(/ziwei)·집 살펴보기(/house)·방향 고르기(/ways)를 페이지를 새로 열지 않고 바꾼다.
 * Next 라우터로 옮기면 그사이 새 배포가 올라왔을 때 페이지 전체를 새로 열어, 메모리에만 있는 입력이
 * 사라진다 (기억하기를 켠 사람만 내 사주가 남는다, FR-IN-08). 그래서 주소만 바꾸고 화면은 AppScreens가 고른다.
 */
import { useSyncExternalStore, type MouseEvent } from 'react';

import { HOME_PATH, RESULT_PATH } from './paths';

/** 결과 화면 코드를 받는다. 받아 둔 뒤에는 다시 받지 않고, 실패하면 다음에 다시 받는다 */
export function loadResultScreen() {
  return import('@/components/saju/saju-result');
}

/** 궁합 화면 코드(궁합 카드 포함)를 받는다 (T10.5) */
export function loadGunghapScreen() {
  return import('@/components/gunghap/gunghap-screen');
}

/** 이름 풀이 화면 코드(이름 카드 포함)를 받는다 (T11.4) */
export function loadNamingScreen() {
  return import('@/components/naming/naming-screen');
}

/** 주역 점 화면 코드(64괘 표와 카드 포함)를 받는다 (T12.4) */
export function loadIchingScreen() {
  return import('@/components/iching/iching-screen');
}

/** 날 고르기 화면 코드(날의 표와 카드 포함)를 받는다 (T13.4) */
export function loadDaypickScreen() {
  return import('@/components/daypick/daypick-screen');
}

/** 자미두수 화면 코드(별의 표와 카드 포함)를 받는다 (T14.4) */
export function loadZiweiScreen() {
  return import('@/components/ziwei/ziwei-screen');
}

/** 집 살펴보기 화면 코드(집 카드 포함)를 받는다 (T15.3) */
export function loadHouseScreen() {
  return import('@/components/house/house-screen');
}

/** 방향 고르기 화면 코드(판의 표 포함)를 받는다 (T19.1) */
export function loadWaysScreen() {
  return import('@/components/ways/ways-screen');
}

/**
 * 결과 화면에서 이어지는 화면들의 코드를 차례로 받아 둔다. 결과를 보는 사이 새 배포가 올라오면
 * 옛 코드를 못 받기 때문이다 (T10.5)
 */
export async function loadLinkedScreens() {
  await loadGunghapScreen();
  await loadNamingScreen();
  await loadZiweiScreen();
  await loadIchingScreen();
  await loadDaypickScreen();
  await loadWaysScreen();
  await loadHouseScreen();
}

/** openScreen이 주소를 바꿨다고 알리는 이벤트 */
const SCREEN_CHANGE = 'yeoksul:screen';

/** 주소 변화 듣기: openScreen과 뒤로·앞으로 가기 */
function subscribeToPath(onChange: () => void) {
  window.addEventListener(SCREEN_CHANGE, onChange);
  window.addEventListener('popstate', onChange);
  return () => {
    window.removeEventListener(SCREEN_CHANGE, onChange);
    window.removeEventListener('popstate', onChange);
  };
}

/**
 * 지금 화면의 주소. initialPath는 서버가 그린 페이지의 주소다. usePathname은 Next가 이어받기를 마치기
 * 전에 바꾼 주소를 놓쳐 화면이 멈추므로 쓰지 않는다 (느린 기기에서 뜨자마자 누르면 생긴다)
 */
export function useScreenPath(initialPath: string): string {
  return useSyncExternalStore(
    subscribeToPath,
    () => window.location.pathname,
    () => initialPath,
  );
}

/**
 * 주소만 바꾼 기록을 남긴다. Next는 기록마다 어느 페이지인지 적어 두고(window.history.pushState도 바꿔 끼운다),
 * 새로 고친 뒤 그 기록으로 돌아가면 그 페이지를 서버에서 다시 받는다. 주소와 페이지가 다르면 화면이 멈추고,
 * 같아도 화면을 갈아 끼워 그사이 친 글이 지워진다. 그래서 브라우저의 원래 함수로 떠나는 기록과 새 기록을
 * 모두 비운다. 빈 기록은 Next가 건드리지 않고, 화면은 useScreenPath가 고른다 (T18.2)
 */
function pushPath(path: string) {
  History.prototype.replaceState.call(window.history, null, '');
  History.prototype.pushState.call(window.history, null, '', path);
}

/** 서버에 묻지 않고 화면을 바꾼다 */
export function openScreen(path: string) {
  if (window.location.pathname !== path) pushPath(path);
  window.dispatchEvent(new Event(SCREEN_CHANGE));
  window.scrollTo(0, 0);
}

/** 화면 링크를 눌렀을 때: 새 탭으로 여는 누르기는 브라우저에 맡긴다 */
function openOnClick(event: MouseEvent<HTMLAnchorElement>, path: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openScreen(path);
}

/** 첫 화면 링크를 눌렀을 때 */
export function openHomeOnClick(event: MouseEvent<HTMLAnchorElement>) {
  openOnClick(event, HOME_PATH);
}

/** 결과 화면 링크를 눌렀을 때 (궁합·이름 화면에서 돌아가기) */
export function openResultOnClick(event: MouseEvent<HTMLAnchorElement>) {
  openOnClick(event, RESULT_PATH);
}
