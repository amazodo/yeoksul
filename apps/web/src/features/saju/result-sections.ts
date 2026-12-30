/**
 * 결과 화면의 칸 차례와 칸 바로가기 (T6.2).
 * 쉬운 모드는 한눈에 보기 세 줄을 맨 앞에 두고(T18.5), 읽기 쉬운 풀이(주제별 풀이)를 원국표·오행 바로 다음에,
 * 용어 뜻(원국 풀이)은 두지 않는다. 칸 이름도 역학의 말 대신 쉬운 말로 부르고(T20.1),
 * 바로가기는 '주제별 풀이' 하나 대신 주제 이름으로 나눈다.
 * 전문가 모드는 근거가 쌓이는 차례(원국 → 강약·용신 → 원국 풀이 → 주제별 풀이 → 운)를 그대로 둔다.
 * 결과 이미지(T6.3)는 두 모드 모두 풀이 칸들 뒤, 전문가 모드의 계산 과정 앞이다.
 * 원국표와 오행은 맨 위의 펼친 책에 놓인다 (T16.2). 쉬운 모드는 한눈에 보기가 왼쪽 쪽이다.
 * 다른 화면으로 가는 여섯 칸은 내 풀이를 다 읽은 뒤, 결과 이미지 앞의 이어 보기 한 판에 모은다 (T16.2). 내 사주를 쓰는 궁합과 자미두수가 앞이다.
 * AI 상담(T8.8)은 결과 이미지 바로 뒤다. 지금은 숨겨 둔다 (T17.4, lib/feature-flags.ts).
 * 풀이 내려받기(T17.3)는 두 모드 모두 맨 끝이다. 맨 위에도 단추가 하나 더 있다.
 */
import type { ViewMode } from '@/stores/view-mode-store';

/** 결과 화면의 칸 */
export type ResultSectionId =
  | 'glance'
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
  | 'ways'
  | 'house'
  | 'share'
  | 'chat'
  | 'trace'
  | 'save';

/** 다른 화면으로 이어지는 칸 */
const LINKED_SECTION_IDS = [
  'gunghap',
  'ziwei',
  'naming',
  'iching',
  'daypick',
  'ways',
  'house',
] as const;
export type LinkedSectionId = (typeof LINKED_SECTION_IDS)[number];

/** 이어 보기 판의 첫 칸인지 (여기서 여섯 칸을 한꺼번에 그린다) */
export function isFirstLinked(id: ResultSectionId): boolean {
  return id === LINKED_SECTION_IDS[0];
}

/** 맨 위의 펼친 책에 놓이는 칸인지 */
export function isSpreadSection(id: ResultSectionId): boolean {
  return id === 'glance' || id === 'chart' || id === 'elements';
}

/** 바로가기 한 칸: 이름과 칸이나 주제 제목의 id */
export interface ResultSectionLink {
  readonly label: string;
  readonly anchor: string;
}

/** 모드별 칸 차례 */
const SECTION_ORDER: Readonly<Record<ViewMode, readonly ResultSectionId[]>> = {
  easy: [
    'glance',
    'chart',
    'elements',
    'interpretation',
    'yongsin',
    'luck',
    'sinsal',
    'gunghap',
    'ziwei',
    'naming',
    'iching',
    'daypick',
    'ways',
    'house',
    'share',
    'chat',
    'save',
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
    'ziwei',
    'naming',
    'iching',
    'daypick',
    'ways',
    'house',
    'share',
    'chat',
    'trace',
    'save',
  ],
};

/** 칸 이름과 제목 id (각 칸 컴포넌트의 h2 id) */
const SECTION_LINKS: Readonly<Record<ResultSectionId, ResultSectionLink>> = {
  glance: { label: '한눈에', anchor: 'glance-title' },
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
  ways: { label: '방향 고르기', anchor: 'ways-title' },
  house: { label: '집', anchor: 'house-title' },
  share: { label: '이미지 공유', anchor: 'share-title' },
  chat: { label: 'AI 상담', anchor: 'chat-title' },
  trace: { label: '계산 과정', anchor: 'trace-title' },
  save: { label: '내려받기', anchor: 'save-title' },
};

/** 쉬운 모드에서 달리 부르는 칸 이름 (T20.1) */
const EASY_SECTION_LABELS: Readonly<Partial<Record<ResultSectionId, string>>> = {
  chart: '여덟 글자',
  elements: '다섯 기운',
  yongsin: '맞는 기운',
  sinsal: '타고난 별',
};

/** 칸의 바로가기. 쉬운 모드는 쉬운 이름으로 */
function sectionLinkOf(id: ResultSectionId, mode: ViewMode): ResultSectionLink {
  const link = SECTION_LINKS[id];
  return mode === 'easy' ? { ...link, label: EASY_SECTION_LABELS[id] ?? link.label } : link;
}

/** 화면에 있는 칸 (운의 흐름은 대운을 구할 수 있을 때만, AI 상담은 서버에서 켰을 때만, 쉬운 모드의 별은 있을 때만) */
export interface SectionAvailability {
  readonly luck: boolean;
  readonly chat: boolean;
  readonly stars: boolean;
}

/** 칸이 화면에 있는지 */
function isAvailable(id: ResultSectionId, mode: ViewMode, available: SectionAvailability): boolean {
  if (id === 'sinsal') return mode === 'expert' || available.stars;
  if (id === 'luck') return available.luck;
  if (id === 'chat') return available.chat;
  return true;
}

/** 이 모드에서 보일 칸의 차례 */
export function resultSectionsOf(
  mode: ViewMode,
  available: SectionAvailability,
): ResultSectionId[] {
  return SECTION_ORDER[mode].filter((id) => isAvailable(id, mode, available));
}

/** 다음 해의 운 제목의 id. 고른 해의 운(interpretation-year)과 함께 나와 따로 둔다 (T18.5) */
export const NEXT_YEAR_ANCHOR = 'interpretation-next-year';

/** 해와 상관없는 주제의 바로가기 */
const TOPIC_LINKS: readonly ResultSectionLink[] = [
  { label: '오늘', anchor: 'moment-day' },
  { label: '이번 달', anchor: 'moment-month' },
  { label: '성격', anchor: 'interpretation-personality' },
  { label: '직업', anchor: 'interpretation-career' },
  { label: '재물', anchor: 'interpretation-wealth' },
  { label: '관계', anchor: 'interpretation-relationship' },
  { label: '건강', anchor: 'interpretation-health' },
];

/** 바로가기에 이름을 붙일 해들 (결과 화면의 LuckTimeline에서 쓰는 값) */
interface LinkedYears {
  readonly year: number | null;
  readonly thisYear: number | null;
  readonly nextYear: number | null;
}

/** 주제마다의 바로가기: 오늘부터 건강까지, 고른 해, 다음 해 (T18.5) */
export function topicLinksOf({ year, thisYear, nextYear }: LinkedYears): ResultSectionLink[] {
  const yearLink = (value: number, anchor: string): ResultSectionLink => ({
    label: value === thisYear ? '올해' : `${String(value)}년`,
    anchor,
  });
  return [
    ...TOPIC_LINKS,
    ...(year === null ? [] : [yearLink(year, 'interpretation-year')]),
    ...(nextYear === null || nextYear === year ? [] : [yearLink(nextYear, NEXT_YEAR_ANCHOR)]),
  ];
}

/** 칸 바로가기 목록. 쉬운 모드는 '주제별 풀이' 자리에 주제마다의 바로가기(topics)를 넘긴다 */
export function resultSectionLinksOf(
  sections: readonly ResultSectionId[],
  mode: ViewMode,
  topics: readonly ResultSectionLink[] = [SECTION_LINKS.interpretation],
): ResultSectionLink[] {
  return sections.flatMap((id) => (id === 'interpretation' ? topics : [sectionLinkOf(id, mode)]));
}
