'use client';

import { lazy, Suspense, useEffect, type ReactNode } from 'react';

import { NoInput } from '@/components/saju/no-input';
import { documentTitleOf, RESULT_PATH } from '@/features/navigation/paths';
import { loadResultScreen, useScreenPath } from '@/features/navigation/screens';
import { useBirthInputStore } from '@/stores/birth-input-store';

/** 결과 화면 (입력 폼이 코드를 미리 받아 둔다) */
const SajuResult = lazy(async () => ({ default: (await loadResultScreen()).SajuResult }));

/** 결과 화면 칸: 입력이 없으면(새로 고침·바로 열기) 결과 코드를 받지 않고 안내만 보인다 */
function ResultScreen({ chatEnabled }: { chatEnabled: boolean }) {
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  if (!hasEntry) return <NoInput />;
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">결과를 불러오는 중…</p>}>
      <SajuResult chatEnabled={chatEnabled} />
    </Suspense>
  );
}

/**
 * 주소에 맞는 화면. 두 페이지(/·/saju)가 같은 틀을 써서, 어느 쪽으로 들어와도 페이지를 새로 열지 않고
 * 오간다. 화면이 바뀌면 문서 제목을 바꾸고 화면 읽기 프로그램에 알린다.
 */
export function AppScreens({
  path: initialPath,
  home,
  chatEnabled,
}: {
  path: string;
  home: ReactNode;
  chatEnabled: boolean;
}) {
  const path = useScreenPath(initialPath);
  const title = documentTitleOf(path);
  useEffect(() => {
    document.title = title;
  }, [title]);
  return (
    <>
      <p className="sr-only" aria-live="polite">
        {title}
      </p>
      {path === RESULT_PATH ? <ResultScreen chatEnabled={chatEnabled} /> : home}
    </>
  );
}
