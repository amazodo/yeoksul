'use client';

import { Button } from '@/components/ui/button';
import { isAndroid, outsideUrlOf, useInAppBrowser } from '@/lib/in-app-browser';

/** 앱의 메뉴로 여는 법. 단추가 듣지 않거나 없을 때 쓴다 */
const MENU_GUIDES = {
  android: "메뉴(⋮)에서 '다른 브라우저로 열기'를 누르세요.",
  iphone: '공유 단추에서 사파리를 고르세요.',
} as const;

/**
 * 카카오톡 같은 앱 안에서 열었을 때 크롬이나 사파리로 옮겨 가게 하는 안내 (T17.6).
 * 앱 안에서는 이미지와 파일을 저장하지 못하는데, 입력한 뒤에 옮기면 생년월일시를 다시 넣어야 해서 첫 화면에 둔다
 */
export function OpenOutside() {
  if (!useInAppBrowser()) return null;
  const android = isAndroid();
  const url = outsideUrlOf(window.location.href);
  return (
    <aside
      aria-label="다른 브라우저로 열기"
      className="border-b border-notice-border bg-notice px-4 py-3"
      data-open-outside
    >
      <div className="mx-auto max-w-6xl space-y-2 md:px-4">
        <p className="leading-snug font-semibold break-keep">
          {android ? '크롬' : '사파리'}에서 열면 이미지와 파일도 저장할 수 있어요.
        </p>
        {url !== null && (
          <Button asChild size="sm">
            <a href={url}>다른 브라우저로 열기</a>
          </Button>
        )}
        <p className="text-sm break-keep text-muted-foreground">
          {url === null ? '' : '안 열리면 '}
          {MENU_GUIDES[android ? 'android' : 'iphone']}
        </p>
      </div>
    </aside>
  );
}
