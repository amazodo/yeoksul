import {
  DISCLAIMER_TEXT,
  PRIVACY_TEXT,
  SERVICE_NAME,
  SERVICE_VERSION,
  SUPPORTED_BROWSERS_TEXT,
} from '@/lib/site';

/**
 * 바닥글: 면책 문구(PRD 7.4), 개인정보 안내, 지원 브라우저, 버전 (T7.8). 모든 화면 하단에 늘 표시한다.
 * 면책 문구는 결과 이미지에도 같은 글을 넣는다 (T6.3)
 */
export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/60">
      <div className="mx-auto w-full max-w-3xl space-y-2 px-4 py-5 text-xs leading-relaxed text-muted-foreground">
        <p>{DISCLAIMER_TEXT}</p>
        <p>{PRIVACY_TEXT}</p>
        <p>{SUPPORTED_BROWSERS_TEXT}</p>
        <p>
          {SERVICE_NAME} v{SERVICE_VERSION}
        </p>
      </div>
    </footer>
  );
}
