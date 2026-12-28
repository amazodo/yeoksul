import {
  GUNGHAP_PATH,
  GUNGHAP_TITLE,
  NAMING_PATH,
  NAMING_TITLE,
} from '@/features/navigation/paths';
import { loadGunghapScreen, loadNamingScreen } from '@/features/navigation/screens';
import type { LinkedSectionId } from '@/features/saju/result-sections';

import { ScreenEntry, type ScreenEntryProps } from './screen-entry';

/** 결과 화면에서 이어지는 화면의 칸 */
const LINKED_ENTRIES: Readonly<Record<LinkedSectionId, ScreenEntryProps>> = {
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
      '한글 이름의 첫소리에서 오행을 읽고, 내 사주에 필요한 기운과 견줘요. 새 이름을 지을 때 참고할 첫소리도 보여 드려요.',
    buttonLabel: '이름 보기',
    path: NAMING_PATH,
    load: loadNamingScreen,
  },
};

/** 궁합(T10.5)·이름 풀이(T11.4) 화면으로 가는 칸 */
export function LinkedEntry({ id }: { id: LinkedSectionId }) {
  return <ScreenEntry {...LINKED_ENTRIES[id]} />;
}
