/**
 * 결과 화면의 칸 차례와 칸 바로가기 (T6.2).
 * 쉬운 모드는 읽기 쉬운 풀이(주제별 풀이)를 원국표·오행 바로 다음에 두고, 용어 뜻(원국 풀이)은 뒤로 보낸다.
 * 전문가 모드는 근거가 쌓이는 차례(원국 → 강약·용신 → 원국 풀이 → 주제별 풀이 → 운)를 그대로 둔다.
 * 결과 이미지(T6.3)는 두 모드 모두 풀이 칸들 뒤, 전문가 모드의 계산 과정 앞이다.
 * 궁합(T10.5)과 이름 풀이(T11.4), 자미두수(T14.4), 주역 점(T12.4), 날 고르기(T13.4), 집 살펴보기(T15.3)는 내 풀이를 다 읽은 뒤, 결과 이미지 앞이다. 그 화면으로 가는 단추만 있다.
 * AI 상담(T8.8)은 결과 이미지 바로 뒤다: 풀이를 다 읽은 뒤 묻는 칸이라 결과 화면 아래에 둔다.
 */
import type { ViewMode } from '@/stores/view-mode-store';

/** 결과 화면의 칸 */
export type ResultSectionId =
  | 'chart'
  | 'elements'
  | 'interpretation'
  | 'yongsin'
  | 'luck'
  | 'reading'
  | 'sinsal'
  | 'gunghap'
  | 'naming'
  | 'ziwei'
  | 'iching'
  | 'daypick'
  | 'house'
  | 'share'
  | 'chat'
  | 'trace';

/** 다른 화면으로 이어지는 칸 */
const LINKED_SECTION_IDS = ['gunghap', 'naming', 'ziwei', 'iching', 'daypick', 'house'] as const;
export type LinkedSectionId = (typeof LINKED_SECTION_IDS)[number];

/** 다른 화면으로 가는 칸인지 */
export function isLinkedSection(id: ResultSectionId): id is LinkedSectionId {
  return LINKED_SECTION_IDS.some((linked) => linked === id);
}

/** 바로가기 한 칸: 이름과 칸 제목의 id */
export interface ResultSectionLink {
  readonly id: ResultSectionId;
  readonly label: string;
  readonly anchor: string;
}

/** 모드별 칸 차례 */
const SECTION_ORDER: Readonly<Record<ViewMode, readonly ResultSectionId[]>> = {
  easy: [
    'chart',
    'elements',
    'interpretation',
    'yongsin',
    'luck',
    'reading',
    'sinsal',
    'gunghap',
    'naming',
    'ziwei',
    'iching',
    'daypick',
    'house',
    'share',
    'chat',
  ],
  expert: [
    'chart',
    'elements',
    'yongsin',
    'reading',
    'interpretation',
    'luck',
    'sinsal',
    'gunghap',
    'naming',
    'ziwei',
    'iching',
    'daypick',
    'house',
    'share',
    'chat',
    'trace',
  ],
};

/** 칸 이름과 제목 id (각 칸 컴포넌트의 h2 id) */
const SECTION_LINKS: Readonly<Record<ResultSectionId, Omit<ResultSectionLink, 'id'>>> = {
  chart: { label: '원국표', anchor: 'chart-title' },
  elements: { label: '오행', anchor: 'element-title' },
  interpretation: { label: '주제별 풀이', anchor: 'interpretation-title' },
  yongsin: { label: '강약·용신', anchor: 'yongsin-title' },
  luck: { label: '운의 흐름', anchor: 'luck-title' },
  reading: { label: '원국 풀이', anchor: 'reading-title' },
  sinsal: { label: '신살', anchor: 'sinsal-title' },
  gunghap: { label: '궁합', anchor: 'gunghap-title' },
  naming: { label: '작명·이름', anchor: 'naming-title' },
  ziwei: { label: '자미두수', anchor: 'ziwei-title' },
  iching: { label: '주역 점', anchor: 'iching-title' },
  daypick: { label: '날 고르기', anchor: 'daypick-title' },
  house: { label: '집', anchor: 'house-title' },
  share: { label: '이미지 공유', anchor: 'share-title' },
  chat: { label: 'AI 상담', anchor: 'chat-title' },
  trace: { label: '계산 과정', anchor: 'trace-title' },
};

/** 화면에 있는 칸 (운의 흐름은 대운을 구할 수 있을 때만, AI 상담은 서버에서 켰을 때만) */
export interface SectionAvailability {
  readonly luck: boolean;
  readonly chat: boolean;
}

/** 칸이 화면에 있는지 */
function isAvailable(id: ResultSectionId, available: SectionAvailability): boolean {
  if (id === 'luck') return available.luck;
  if (id === 'chat') return available.chat;
  return true;
}

/** 이 모드에서 보일 칸의 차례 */
export function resultSectionsOf(
  mode: ViewMode,
  available: SectionAvailability,
): ResultSectionId[] {
  return SECTION_ORDER[mode].filter((id) => isAvailable(id, available));
}

/** 칸 바로가기 목록 */
export function resultSectionLinksOf(sections: readonly ResultSectionId[]): ResultSectionLink[] {
  return sections.map((id) => ({ id, ...SECTION_LINKS[id] }));
}
