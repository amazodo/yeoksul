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
  ZIWEI_PATH,
  ZIWEI_TITLE,
} from '@/features/navigation/paths';
import {
  loadDaypickScreen,
  loadGunghapScreen,
  loadHouseScreen,
  loadIchingScreen,
  loadNamingScreen,
  loadZiweiScreen,
} from '@/features/navigation/screens';
import type { LinkedSectionId } from '@/features/saju/result-sections';

import { ScreenEntry, type ScreenEntryProps } from './screen-entry';

/** 다른 화면으로 가는 칸 (첫 화면 메뉴도 이름·주소·단추 글을 여기서 읽는다) */
export const LINKED_ENTRIES: Readonly<Record<LinkedSectionId, ScreenEntryProps>> = {
  gunghap: {
    titleId: 'gunghap-title',
    title: GUNGHAP_TITLE,
    description:
      '부부나 연인의 사주를 내 사주와 나란히 놓고 잘 맞는 점과 맞춰 갈 점을 봐요. 점수는 매기지 않아요. 상대가 태어난 시각을 몰라도 볼 수 있어요.',
    buttonLabel: '궁합 보기',
    path: GUNGHAP_PATH,
    load: loadGunghapScreen,
  },
  naming: {
    titleId: 'naming-title',
    title: NAMING_TITLE,
    description:
      '이름의 소리와 한자의 뜻, 획수를 풀고, 이름 주인의 사주나 부모님의 사주와 이름까지 묶어서 봐요. 새 이름을 짓는다면 건강, 배움, 재물처럼 바람을 골라 추천받을 수 있어요. 이름만 넣어도 돼요.',
    buttonLabel: '작명·이름 보기',
    path: NAMING_PATH,
    load: loadNamingScreen,
  },
  ziwei: {
    titleId: 'ziwei-title',
    title: ZIWEI_TITLE,
    description:
      '음력 생일과 태어난 시로 열두 자리에 별을 놓아 나와 재물, 일, 바깥 활동을 읽어요. 사주와는 다른 옛 방법이에요. 태어난 시각을 알아야 볼 수 있어요.',
    buttonLabel: '자미두수 보기',
    path: ZIWEI_PATH,
    load: loadZiweiScreen,
  },
  iching: {
    titleId: 'iching-title',
    title: ICHING_TITLE,
    description:
      '물음을 하나 정하고 동전 셋을 여섯 번 던져 『주역』의 64괘 가운데 하나를 얻어요. 생년월일은 쓰지 않아요.',
    buttonLabel: '주역 점 보기',
    path: ICHING_PATH,
    load: loadIchingScreen,
  },
  daypick: {
    titleId: 'daypick-title',
    title: DAYPICK_TITLE,
    description:
      '혼인, 이사, 개업, 계약, 먼 길, 출산에 어울리는 날을 골라 왜 좋은지 풀어 드려요. 생년월일은 쓰지 않아요.',
    buttonLabel: '날 고르기 보기',
    path: DAYPICK_PATH,
    load: loadDaypickScreen,
  },
  house: {
    titleId: 'house-title',
    title: HOUSE_TITLE,
    description:
      '집과 현관, 안방의 방향부터 빛과 바람까지 풍수의 눈으로 살펴보고 먼저 손볼 곳을 알려 드려요. 태어난 해를 넣으면 나에게 맞는 방향도 봐요.',
    buttonLabel: '집 살펴보기 시작',
    path: HOUSE_PATH,
    load: loadHouseScreen,
  },
};

/** 궁합(T10.5)·이름 풀이(T11.4)·주역 점(T12.4)·날 고르기(T13.4)·자미두수(T14.4)·집 살펴보기(T15.3) 화면으로 가는 칸 */
export function LinkedEntry({ id }: { id: LinkedSectionId }) {
  return <ScreenEntry {...LINKED_ENTRIES[id]} />;
}
