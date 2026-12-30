'use client';

import {
  DAYPICK_PATH,
  DAYPICK_TITLE,
  GUNGHAP_PATH,
  GUNGHAP_TITLE,
  HOUSE_PATH,
  HOUSE_TITLE,
  ICHING_PATH,
  ICHING_TITLE,
  NAMING_PATH,
  NAMING_TITLE,
  WAYS_PATH,
  WAYS_TITLE,
  ZIWEI_PATH,
  ZIWEI_TITLE,
} from '@/features/navigation/paths';
import {
  loadDaypickScreen,
  loadGunghapScreen,
  loadHouseScreen,
  loadIchingScreen,
  loadNamingScreen,
  loadWaysScreen,
  loadZiweiScreen,
} from '@/features/navigation/screens';
import type { LinkedSectionId } from '@/features/saju/result-sections';

/** 다른 화면으로 가는 칸의 이름과 주소 */
interface LinkedEntry {
  /** 결과 화면에서 쓰는 칸 제목의 id (칸 바로가기가 쓴다) */
  readonly titleId: string;
  /** 칸 제목이자 화면 이름 */
  readonly title: string;
  readonly buttonLabel: string;
  readonly path: string;
  readonly load: () => Promise<unknown>;
}

/** 다른 화면으로 가는 칸. 첫 화면 메뉴, 결과 화면의 이어 보기, 머리글 메뉴가 함께 읽는다 */
export const LINKED_ENTRIES: Readonly<Record<LinkedSectionId, LinkedEntry>> = {
  gunghap: {
    titleId: 'gunghap-title',
    title: GUNGHAP_TITLE,
    buttonLabel: '궁합 보기',
    path: GUNGHAP_PATH,
    load: loadGunghapScreen,
  },
  naming: {
    titleId: 'naming-title',
    title: NAMING_TITLE,
    buttonLabel: '작명·이름 보기',
    path: NAMING_PATH,
    load: loadNamingScreen,
  },
  ziwei: {
    titleId: 'ziwei-title',
    title: ZIWEI_TITLE,
    buttonLabel: '자미두수 보기',
    path: ZIWEI_PATH,
    load: loadZiweiScreen,
  },
  iching: {
    titleId: 'iching-title',
    title: ICHING_TITLE,
    buttonLabel: '주역 점 보기',
    path: ICHING_PATH,
    load: loadIchingScreen,
  },
  daypick: {
    titleId: 'daypick-title',
    title: DAYPICK_TITLE,
    buttonLabel: '날 고르기 보기',
    path: DAYPICK_PATH,
    load: loadDaypickScreen,
  },
  ways: {
    titleId: 'ways-title',
    title: WAYS_TITLE,
    buttonLabel: '방향 고르기 보기',
    path: WAYS_PATH,
    load: loadWaysScreen,
  },
  house: {
    titleId: 'house-title',
    title: HOUSE_TITLE,
    buttonLabel: '집 살펴보기 시작',
    path: HOUSE_PATH,
    load: loadHouseScreen,
  },
};

/** 화면 코드를 못 받았을 때의 까닭과 할 일 */
export function OpenFailedNote({ title }: { title: string }) {
  return (
    <p role="alert" className="text-sm text-destructive">
      {title} 화면을 불러오지 못했어요. 입력은 그대로 있으니 연결을 확인하고 다시 눌러 주세요. 계속
      안 되면 새로 고친 뒤 다시 입력해 주세요.
    </p>
  );
}
