/**
 * 글을 파일로 저장하거나 복사한다 (T17.3). 서버를 거치지 않고 브라우저 안에서만 한다.
 */

/** 저장이 시작될 때까지 임시 주소를 남겨 두는 시간 */
const URL_KEEP_MS = 60_000;

/** 메모장처럼 글자 갈래를 묻지 않는 앱에서도 한글이 깨지지 않게 앞에 붙이는 표시 */
const BYTE_ORDER_MARK = '\uFEFF';

/** 글을 텍스트 파일로 내려받는다 */
export function saveTextFile(name: string, text: string): void {
  const blob = new Blob([BYTE_ORDER_MARK, text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, URL_KEEP_MS);
}

/**
 * 앱 안의 브라우저 표시: 카카오톡, 안드로이드 웹뷰(wv), 네이버, 인스타그램, 페이스북, 라인.
 * 이런 곳은 기기 안에서 만든 파일(blob 주소)을 저장하지 못한다. 카카오톡은 받기를 시작한다고 한 뒤
 * '지원하지 않는 파일 형식'이라고 한다 (2026-12-29 사용자 제보, devtalk.kakao.com/t/topic/146696)
 */
const IN_APP_BROWSER = /KAKAOTALK|; wv\)|NAVER\(inapp|Instagram|FBA[NV]|\bLine\//i;

/** 파일을 저장할 수 있는 브라우저인지. 앱 안의 브라우저면 false */
export function canSaveFile(userAgent: string = navigator.userAgent): boolean {
  return !IN_APP_BROWSER.test(userAgent);
}

/** 옛 방식의 복사. 앱 안의 브라우저는 새 방식(clipboard)을 막기도 한다 */
function copyByCommand(text: string): boolean {
  const focused = document.activeElement;
  const area = document.createElement('textarea');
  area.value = text;
  area.readOnly = true;
  area.className = 'fixed top-0 left-0 opacity-0';
  document.body.append(area);
  area.select();
  try {
    // 대신할 것이 없는 곳을 위한 마지막 방법이라 옛 기능을 쓴다
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    area.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  }
}

/** 글을 복사한다. 새 방식이 막히면 옛 방식으로 한 번 더 하고, 둘 다 막히면 false */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyByCommand(text);
  }
}
