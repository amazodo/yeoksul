'use client';

import { lazy, Suspense, useEffect, type ReactNode } from 'react';

import { NoInput } from '@/components/saju/no-input';
import {
  documentTitleOf,
  DAYPICK_PATH,
  GUNGHAP_PATH,
  HOUSE_PATH,
  ICHING_PATH,
  NAMING_PATH,
  RESULT_PATH,
  WAYS_PATH,
  ZIWEI_PATH,
} from '@/features/navigation/paths';
import {
  loadDaypickScreen,
  loadGunghapScreen,
  loadHouseScreen,
  loadIchingScreen,
  loadNamingScreen,
  loadResultScreen,
  loadWaysScreen,
  loadZiweiScreen,
  useScreenPath,
} from '@/features/navigation/screens';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useRememberedEntryStore } from '@/stores/remembered-entry-store';

import { ScreenBody } from './screen-band';

/** 결과 화면 (입력 폼이 코드를 미리 받아 둔다) */
const SajuResult = lazy(async () => ({ default: (await loadResultScreen()).SajuResult }));

/** 궁합 화면 (T10.5) */
const GunghapScreen = lazy(async () => ({ default: (await loadGunghapScreen()).GunghapScreen }));

/** 이름 풀이 화면 (T11.4) */
const NamingScreen = lazy(async () => ({ default: (await loadNamingScreen()).NamingScreen }));

/** 주역 점 화면 (T12.4) */
const IchingScreen = lazy(async () => ({ default: (await loadIchingScreen()).IchingScreen }));

/** 날 고르기 화면 (T13.4) */
const DaypickScreen = lazy(async () => ({ default: (await loadDaypickScreen()).DaypickScreen }));

/** 자미두수 화면 (T14.4) */
const ZiweiScreen = lazy(async () => ({ default: (await loadZiweiScreen()).ZiweiScreen }));

/** 집 살펴보기 화면 (T15.3) */
const HouseScreen = lazy(async () => ({ default: (await loadHouseScreen()).HouseScreen }));

/** 방향 고르기 화면 (T19.1) */
const WaysScreen = lazy(async () => ({ default: (await loadWaysScreen()).WaysScreen }));

/** 생년월일 없이도 보이는 화면: 주소 → 화면 */
const OPEN_SCREENS: ReadonlyMap<string, ReactNode> = new Map([
  [ICHING_PATH, <IchingScreen key={ICHING_PATH} />],
  [DAYPICK_PATH, <DaypickScreen key={DAYPICK_PATH} />],
  [WAYS_PATH, <WaysScreen key={WAYS_PATH} />],
  [HOUSE_PATH, <HouseScreen key={HOUSE_PATH} />],
  [NAMING_PATH, <NamingScreen key={NAMING_PATH} />],
]);

/** 내 사주가 있어야 보이는 화면: 주소 → 화면 */
const LINKED_SCREENS: ReadonlyMap<string, ReactNode> = new Map([
  [GUNGHAP_PATH, <GunghapScreen key={GUNGHAP_PATH} />],
  [ZIWEI_PATH, <ZiweiScreen key={ZIWEI_PATH} />],
]);

/** 불러오는 동안의 안내 */
function LoadingNote() {
  return (
    <ScreenBody>
      <p className="text-muted-foreground">결과를 불러오는 중…</p>
    </ScreenBody>
  );
}

/** 화면 코드를 받는 동안 안내를 보인다 */
function LoadingScreen({ children }: { children: ReactNode }) {
  return <Suspense fallback={<LoadingNote />}>{children}</Suspense>;
}

/**
 * 입력이 있어야 보이는 화면: 없으면(새로 고침·바로 열기) 화면 코드를 받지 않고 안내만 보인다.
 * 이 기기에 기억한 입력을 읽기 전에는 없다고 말하지 않는다 (T18.4)
 */
function EntryScreen({ children }: { children: ReactNode }) {
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  const restored = useRememberedEntryStore((state) => state.restored);
  if (!hasEntry) return restored ? <NoInput /> : <LoadingNote />;
  return <LoadingScreen>{children}</LoadingScreen>;
}

/** 첫 화면인지 (다른 화면의 주소가 아니면 첫 화면이다) */
function isHomePath(path: string): boolean {
  return path !== RESULT_PATH && !OPEN_SCREENS.has(path) && !LINKED_SCREENS.has(path);
}

/** 주소에 맞는 화면 하나 */
function screenOf(path: string, chatEnabled: boolean): ReactNode {
  if (path === RESULT_PATH) {
    return (
      <EntryScreen key={path}>
        <SajuResult chatEnabled={chatEnabled} />
      </EntryScreen>
    );
  }
  const open = OPEN_SCREENS.get(path);
  if (open !== undefined) return <LoadingScreen key={path}>{open}</LoadingScreen>;
  return <EntryScreen key={path}>{LINKED_SCREENS.get(path)}</EntryScreen>;
}

/**
 * 주소에 맞는 화면. 페이지(/·/saju·/gunghap·/naming·/iching·/days·/ziwei·/house·/ways)가 같은 틀을 써서, 어느 쪽으로 들어와도 페이지를 새로 열지 않고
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
  const restore = useRememberedEntryStore((state) => state.restore);
  useEffect(() => {
    document.title = title;
  }, [title]);
  // 이 기기에 기억한 입력은 화면을 그린 뒤에 읽는다 (서버가 만든 화면과 어긋나지 않게)
  useEffect(() => {
    void restore();
  }, [restore]);
  return (
    <>
      <p className="sr-only" aria-live="polite">
        {title}
      </p>
      {isHomePath(path) ? home : screenOf(path, chatEnabled)}
    </>
  );
}
