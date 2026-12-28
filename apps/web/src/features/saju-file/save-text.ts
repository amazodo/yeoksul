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

/** 글을 복사한다. 브라우저가 막으면 false */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
