import { MENU_HEADING } from '@/lib/display-text';
import { cn } from '@/lib/utils';

import { ServiceCell, type ServiceCellProps } from './service-cell';
import { HexagramPlate, HousePlate, PairPlate, PalacePlate, SoundPlate } from './service-plates';
import { TodayPlate } from './today-plate';

/** 한 줄(여섯 칸 너비)을 반씩 나눈 칸 */
const HALF_ROW = 'lg:col-span-3';

/** 메뉴 칸들. 작명이 가장 넓고, 사주를 먼저 넣어야 하는 궁합과 자미두수는 맨 아래 줄이다 */
const CELLS: readonly ServiceCellProps[] = [
  {
    id: 'naming',
    wide: true,
    className: 'lg:col-span-4',
    description:
      '이름의 소리와 한자의 뜻, 획수를 사주와 묶어 풀어요. 새 이름을 짓는다면 건강, 배움, 재물처럼 바람을 골라 추천받을 수 있어요. 이름만 넣어도 돼요.',
    plate: <SoundPlate />,
  },
  {
    id: 'iching',
    className: 'lg:col-span-2',
    description: '물음을 하나 정하고 동전 셋을 여섯 번 던지면 64괘 가운데 하나가 나와요.',
    plate: <HexagramPlate />,
  },
  {
    id: 'daypick',
    className: HALF_ROW,
    description: '혼인, 이사, 개업, 계약, 먼 길, 출산에 어울리는 날을 골라 왜 좋은지 풀어 드려요.',
    plate: <TodayPlate />,
  },
  {
    id: 'house',
    className: HALF_ROW,
    description: '현관과 안방의 방향부터 빛과 바람까지 살펴 먼저 손볼 곳을 알려 드려요.',
    plate: <HousePlate />,
  },
  {
    id: 'gunghap',
    linked: true,
    className: HALF_ROW,
    description:
      '두 사람의 사주를 나란히 놓고 잘 맞는 점과 맞춰 갈 점을 봐요. 점수는 매기지 않아요.',
    plate: <PairPlate />,
  },
  {
    id: 'ziwei',
    linked: true,
    className: HALF_ROW,
    description: '음력 생일과 태어난 시로 열두 자리에 별을 놓아 나와 재물, 일을 읽어요.',
    plate: <PalacePlate />,
  },
];

/** 겹줄로 두른 메뉴 한 판. 결과 화면은 내 사주를 쓰는 두 칸을 앞에 둔다 (T16.2) */
export function ServiceGrid(props: { className?: string; linkedFirst?: boolean }) {
  const { className, linkedFirst = false } = props;
  const cells = linkedFirst
    ? [...CELLS.filter((cell) => cell.linked), ...CELLS.filter((cell) => cell.linked !== true)]
    : CELLS;
  return (
    <div className={cn('border-[3px] border-primary p-1', className)}>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-px border border-primary bg-primary/30 lg:grid-cols-[repeat(6,minmax(0,1fr))]">
        {cells.map((cell) => (
          <ServiceCell key={cell.id} {...cell} anchored={linkedFirst} />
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
