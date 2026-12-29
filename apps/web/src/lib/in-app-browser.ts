/**
 * 앱 안의 브라우저 (T17.3·T17.6). 카카오톡, 안드로이드 웹뷰(wv), 네이버, 인스타그램, 페이스북, 라인.
 * 이런 곳은 기기 안에서 만든 파일(blob 주소)을 저장하지 못한다. 카카오톡은 받기를 시작한다고 한 뒤
 * '지원하지 않는 파일 형식'이라고 한다 (2026-12-29 사용자 제보, devtalk.kakao.com/t/topic/146696)
 */
import { useSyncExternalStore } from 'react';

const IN_APP_BROWSER = /KAKAOTALK|; wv\)|NAVER\(inapp|Instagram|FBA[NV]|\bLine\//i;
const KAKAOTALK = /KAKAOTALK/i;
const ANDROID = /Android/i;

/** 앱 안의 브라우저인지 */
export function isInAppBrowser(userAgent: string = navigator.userAgent): boolean {
  return IN_APP_BROWSER.test(userAgent);
}

/** 안드로이드인지 (밖에서 여는 메뉴의 이름이 아이폰과 다르다) */
export function isAndroid(userAgent: string = navigator.userAgent): boolean {
  return ANDROID.test(userAgent);
}

/**
 * 앱 밖의 브라우저로 여는 주소. 카카오톡은 기본 브라우저로 여는 자기 주소를 쓰고, 다른 앱은 안드로이드에서만
 * 크롬을 부른다. 아이폰의 다른 앱은 방법이 없어 null. 앱이 공식으로 약속한 기능이 아니라 되지 않을 수 있다
 */
export function outsideUrlOf(href: string, userAgent: string = navigator.userAgent): string | null {
  if (KAKAOTALK.test(userAgent)) {
    return `kakaotalk://web/openExternal?url=${encodeURIComponent(href)}`;
  }
  if (!isAndroid(userAgent)) return null;
  const { protocol, host, pathname } = new URL(href);
  const scheme = protocol.replace(':', '');
  return `intent://${host}${pathname}#Intent;scheme=${scheme};package=com.android.chrome;end`;
}

/** 브라우저는 화면을 보는 동안 바뀌지 않는다 */
function subscribe() {
  return () => undefined;
}

/** 앱 안의 브라우저인지. 서버가 그린 화면에서는 모르므로 false이고, 이어받은 뒤에 값이 들어온다 */
export function useInAppBrowser(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isInAppBrowser(),
    () => false,
  );
}
