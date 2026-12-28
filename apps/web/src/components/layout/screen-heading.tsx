import { useEffect, useRef, type ReactNode } from 'react';

import { SCREEN_TITLE_CLASS } from './screen-band';

/**
 * 궁합·이름 화면의 제목 (T10.5, T11.4). 주소가 같은 채 화면만 바뀌기도 하므로, 나타날 때 맨 위로 올리고
 * 초점을 제목으로 옮겨 화면 읽기 프로그램과 키보드 사용자가 바뀐 곳에서 시작하게 한다
 */
export function ScreenHeading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, []);
  return (
    <h1 ref={ref} tabIndex={-1} className={SCREEN_TITLE_CLASS}>
      {children}
    </h1>
  );
}
