import type { LinkedSectionId } from '@/features/saju/result-sections';
import { MENU_HEADING } from '@/lib/display-text';
import { cn } from '@/lib/utils';

import { ServiceCell, type ServiceCellProps } from './service-cell';
import {
  HexagramPlate,
  HousePlate,
  PairPlate,
  PalacePlate,
  SoundPlate,
  WaysPlate,
} from './service-plates';
import { TodayPlate } from './today-plate';

/** 메뉴 칸의 글과 그림 */
type MenuCell = Omit<ServiceCellProps, 'id' | 'className' | 'anchored'>;

/** 메뉴 칸들. 작명이 가장 넓다. 궁합과 자미두수는 사주를 먼저 넣어야 한다 */
const CELLS: Readonly<Record<LinkedSectionId, MenuCell>> = {
  naming: {
    wide: true,
    description:
      '이름의 소리와 한자의 뜻, 획수를 사주와 묶어 풀어요. 새 이름을 짓는다면 건강, 배움, 재물처럼 바람을 골라 추천받을 수 있어요. 이름만 넣어도 돼요.',
    plate: <SoundPlate />,
  },
  iching: {
    description:
      '물음을 하나 정하고 동전 셋을 여섯 번 던지면 예순네 가지 그림 가운데 하나가 답으로 나와요.',
    plate: <HexagramPlate />,
  },
  daypick: {
    description: '혼인, 이사, 개업, 계약, 먼 길, 출산에 어울리는 날을 골라 왜 좋은지 풀어 드려요.',
    plate: <TodayPlate />,
  },
  ways: {
    description:
      '면접, 만남, 장사, 시험에 어느 쪽으로 나서면 좋은지, 오늘 언제 나서면 좋은지 봐요.',
    plate: <WaysPlate />,
  },
  house: {
    description: '현관과 안방의 방향부터 빛과 바람까지 살펴 먼저 손볼 곳을 알려 드려요.',
    plate: <HousePlate />,
  },
  gunghap: {
    linked: true,
    description:
      '두 사람의 사주를 나란히 놓고 잘 맞는 점과 맞춰 갈 점을 봐요. 점수는 매기지 않아요.',
    plate: <PairPlate />,
  },
  ziwei: {
    linked: true,
    description: '음력 생일과 태어난 시로 열두 자리에 별을 놓아 나와 재물, 일을 읽어요.',
    plate: <PalacePlate />,
  },
};

/** 한 줄(여섯 칸 너비)을 나누는 너비 */
const WIDE = 'lg:col-span-4';
const HALF = 'lg:col-span-3';
const THIRD = 'lg:col-span-2';

/** 칸의 차례와 너비 */
type MenuLayout = readonly (readonly [id: LinkedSectionId, className: string])[];

/** 첫 화면: 사주 없이 바로 여는 화면이 먼저다 */
const HOME_LAYOUT: MenuLayout = [
  ['naming', WIDE],
  ['iching', THIRD],
  ['daypick', HALF],
  ['ways', HALF],
  ['house', THIRD],
  ['gunghap', THIRD],
  ['ziwei', THIRD],
];
/** 결과 화면: 내 사주를 쓰는 두 칸이 먼저다 (T16.2) */
const RESULT_LAYOUT: MenuLayout = [
  ['gunghap', HALF],
  ['ziwei', HALF],
  ['naming', WIDE],
  ['iching', THIRD],
  ['daypick', THIRD],
  ['ways', THIRD],
  ['house', THIRD],
];

/** 겹줄로 두른 메뉴 한 판 */
export function ServiceGrid(props: { className?: string; linkedFirst?: boolean }) {
  const { className, linkedFirst = false } = props;
  const layout = linkedFirst ? RESULT_LAYOUT : HOME_LAYOUT;
  return (
    <div className={cn('border-[3px] border-primary p-1', className)}>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-px border border-primary bg-primary/30 lg:grid-cols-[repeat(6,minmax(0,1fr))]">
        {layout.map(([id, width]) => (
          <ServiceCell key={id} id={id} {...CELLS[id]} className={width} anchored={linkedFirst} />
        ))}
      </ul>
    </div>
  );
}

/**
 * 첫 화면 메뉴 (T16.1): 옛 책의 네 둘레 겹줄(사주쌍변)로 두른 한 장에 모든 화면을 싣는다.
 */
export function ServiceMenu() {
  return (
    <section
      aria-labelledby="menu-title"
      className="mx-auto max-w-6xl px-4 py-10 break-keep md:px-8 md:py-16"
    >
      <h2 id="menu-title" className="font-display text-2xl font-bold text-primary md:text-4xl">
        {MENU_HEADING}
      </h2>
      <ServiceGrid className="mt-4 md:mt-6" />
    </section>
  );
}
