/**
 * 글을 보낸다 (T18.8). 공유 시트가 되는 기기는 시트를 열고, 아니면 복사한다. 서버는 거치지 않는다.
 */
import { copyText } from '@/features/saju-file/save-text';

/** 보낸 결과. blocked는 복사까지 막힌 것 */
export type SendResult = 'shared' | 'cancelled' | 'copied' | 'blocked';

/** 공유 시트를 쓸 수 있는지 (앱 안의 브라우저와 오래된 브라우저는 없다) */
function canShareText(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

/** 글을 공유 시트로 보내고, 시트가 없거나 열리지 않으면 복사한다 */
export async function sendText(title: string, text: string): Promise<SendResult> {
  if (canShareText()) {
    try {
      await navigator.share({ title, text });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    }
  }
  return (await copyText(text)) ? 'copied' : 'blocked';
}
