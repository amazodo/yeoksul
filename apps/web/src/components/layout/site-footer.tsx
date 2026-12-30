import {
  DISCLAIMER_TEXT,
  PLACE_SOURCE_TEXT,
  PRIVACY_TEXT,
  SERVICE_NAME,
  SERVICE_VERSION,
  SUPPORTED_BROWSERS_TEXT,
} from '@/lib/site';

/**
 * 바닥글: 면책 문구(PRD 7.4), 개인정보 안내, 지원 브라우저, 좌표 출처(T18.10), 버전 (T7.8). 모든 화면 하단에 늘 표시한다.
 * 면책 문구는 결과 이미지에도 같은 글을 넣는다 (T6.3)
 */
export function SiteFooter() {
  return (
    <footer className="bg-band text-xs leading-relaxed break-keep text-band-muted">
      <div className="mx-auto grid w-full max-w-6xl gap-x-10 gap-y-4 px-4 py-8 md:grid-cols-[10rem_minmax(0,2fr)_minmax(0,3fr)] md:px-8 md:py-10">
        <p>
          <span className="block font-display text-lg font-bold text-band-foreground">
            {SERVICE_NAME}{' '}
          </span>
          v{SERVICE_VERSION}
        </p>
        <p>{DISCLAIMER_TEXT}</p>
        <div className="space-y-4">
          <p>{PRIVACY_TEXT}</p>
          <p>{SUPPORTED_BROWSERS_TEXT}</p>
          <p>{PLACE_SOURCE_TEXT}</p>
        </div>
      </div>
    </footer>
  );
}
