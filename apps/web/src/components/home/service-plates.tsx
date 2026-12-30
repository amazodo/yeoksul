import { STEMS, getTableRows, type SoundElementVariant } from '@yeoksul/knowledge';
import type { ReactNode } from 'react';

import { marksOf } from '@/features/home/ganji-dial';
import { HEXAGRAM_GRID_SIZE, hexagramGridPath } from '@/features/home/hexagram-grid';
import { elementNameIn } from '@/features/saju/labels';
import { cn } from '@/lib/utils';
import type { ViewMode } from '@/stores/view-mode-store';

/** 그림판의 크기 (메뉴 칸마다 같다) */
const PLATE_CLASS = 'size-24 shrink-0 text-primary sm:size-28';
/** 그림 좌표의 한 변 */
const SIZE = 120;
/** 칸이나 변의 가운데 */
const HALF = 0.5;

/** 정사각 그림판. 뜻은 옆의 글에 있으므로 화면 읽기에서는 뺀다 */
function Plate({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${String(SIZE)} ${String(SIZE)}`}
      aria-hidden="true"
      className={PLATE_CLASS}
      fill="none"
      stroke="currentColor"
    >
      {children}
    </svg>
  );
}

/** 훈민정음 해례본에서 다섯 소리를 대표하는 글자 */
const SOUND_LETTERS = ['ㄱ', 'ㄴ', 'ㅁ', 'ㅅ', 'ㅇ'] as const;

/** 소리 한 칸: 첫소리와 기운의 이름 */
function SoundCell({ letter, name }: { letter: string; name: string }) {
  return (
    <li className="border-r border-border py-3 last:border-r-0 lg:py-5">
      <span className="block font-display text-4xl leading-none font-bold text-primary sm:text-5xl">
        {letter}
      </span>
      <span className="mt-2 block text-xs text-muted-foreground">{name}</span>
    </li>
  );
}

/** 작명: 다섯 소리의 첫 글자와 그 오행 (따로 고르지 않으면 해례본 배속, T11.1). compact면 놓인 자리의 너비를 따른다 */
export function SoundPlate(props: {
  variant?: SoundElementVariant;
  mode?: ViewMode;
  compact?: boolean;
}) {
  const { variant = 'haerye', mode = 'easy', compact = false } = props;
  const rows = getTableRows('initial-sound-elements', variant);
  return (
    <ul
      aria-label="첫소리와 다섯 기운"
      className={cn(
        'grid w-full grid-cols-5 border-y-2 border-primary text-center',
        !compact && 'lg:w-[23rem] lg:shrink-0',
      )}
    >
      {SOUND_LETTERS.map((letter) => {
        const element = rows.find((row) => row.initial === letter)?.element;
        const name = element === undefined ? '' : elementNameIn(mode, element);
        return <SoundCell key={letter} letter={letter} name={name} />;
      })}
    </ul>
  );
}

/** 주역: 64괘 */
export function HexagramPlate() {
  return (
    <svg
      viewBox={`0 0 ${String(HEXAGRAM_GRID_SIZE)} ${String(HEXAGRAM_GRID_SIZE)}`}
      aria-hidden="true"
      className={PLATE_CLASS}
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d={hexagramGridPath()} />
    </svg>
  );
}

/** 집: 문과 창이 있는 평면과 북쪽 바늘 */
export function HousePlate() {
  return (
    <Plate>
      <path d="M8 34H70M88 34H100V110H62M44 110H8V34" strokeWidth="4" />
      <path d="M56 34V62M56 78V110M56 70H8M100 70H78" strokeWidth="2" />
      <path d="M70 31.5H88M70 36.5H88" strokeWidth="1.5" />
      <path d="M44 110V92A18 18 0 0 1 62 110" strokeWidth="1.5" />
      <path d="M110 4L116 24L110 19.5L104 24Z" fill="currentColor" stroke="none" />
    </Plate>
  );
}

/** 나침반이 나눈 쪽의 수와 한쪽의 각도 */
const COMPASS_WAYS = 8;
const WAY_ANGLE = 45;
/** 여덟 쪽을 나누는 줄의 각도 */
const COMPASS_ANGLES = Array.from(
  { length: COMPASS_WAYS },
  (_, index) => (index + HALF) * WAY_ANGLE,
);

/** 방향: 여덟 쪽으로 나눈 나침반과 한쪽을 가리키는 바늘 */
export function WaysPlate() {
  const middle = String(SIZE * HALF);
  return (
    <Plate>
      <circle cx={middle} cy={middle} r="54" strokeWidth="3" />
      <circle cx={middle} cy={middle} r="22" strokeWidth="1.5" />
      {COMPASS_ANGLES.map((angle) => (
        <path
          key={angle}
          d="M60 6V38"
          strokeWidth="1.5"
          transform={`rotate(${String(angle)} ${middle} ${middle})`}
        />
      ))}
      <g transform={`rotate(${String(WAY_ANGLE)} ${middle} ${middle})`}>
        <path d="M60 14L68 60H52Z" fill="currentColor" stroke="none" />
        <path d="M60 106L68 60H52Z" strokeWidth="1.5" />
      </g>
    </Plate>
  );
}

/** 천간합 그림의 자리: 글자 밑줄과 크기, 짝을 잇는 줄의 바깥 끝, 가운데 동그라미의 반지름 */
const PAIR_RING = { baseline: 16, size: 17, lineFrom: 25, hub: 17, hubSize: 20 } as const;
/** 가운데 글자의 밑줄 */
const HUB_BASELINE = 67;

/** 열 글자를 둥글게 놓고 짝끼리 잇는다. 천간합의 짝은 꼭 마주 본다 */
function PairSpokes() {
  const middle = String(SIZE * HALF);
  return marksOf(STEMS).map(({ char, angle }) => (
    <g key={char} transform={`rotate(${String(angle)} ${middle} ${middle})`}>
      <path
        d={`M${middle} ${String(PAIR_RING.lineFrom)}V${String(SIZE * HALF - PAIR_RING.hub)}`}
        strokeWidth="1.5"
      />
      <text
        x={middle}
        y={PAIR_RING.baseline}
        fontSize={PAIR_RING.size}
        textAnchor="middle"
        className="fill-current stroke-none font-display font-bold"
      >
        {char}
      </text>
    </g>
  ));
}

/** 궁합: 천간합의 다섯 짝 */
export function PairPlate() {
  const middle = SIZE * HALF;
  return (
    <Plate>
      <PairSpokes />
      <circle cx={middle} cy={middle} r={PAIR_RING.hub} strokeWidth="2" />
      <text
        x={middle}
        y={HUB_BASELINE}
        fontSize={PAIR_RING.hubSize}
        textAnchor="middle"
        className="fill-current stroke-none font-display font-bold"
      >
        合
      </text>
    </Plate>
  );
}

/** 자미두수 명반의 자리: 지지는 어느 명반에서나 이 칸에 있다. 가운데 네 칸은 비운다 */
const PALACE_ROWS = [
  ['巳', '午', '未', '申'],
  ['辰', '', '', '酉'],
  ['卯', '', '', '戌'],
  ['寅', '丑', '子', '亥'],
] as const;
const PALACE_CELL = SIZE / PALACE_ROWS.length;
/** 칸 가운데에서 글자 밑줄까지 */
const PALACE_BASELINE = 5;
/** 가운데 칸에 놓은 북두칠성 (자미두수의 '두수'가 북두의 별이다) */
const DIPPER = '40,54 49,47 57,50 65,56 66,68 80,72 84,60';

/** 자미두수: 명반의 열두 자리와 북두칠성 */
export function PalacePlate() {
  return (
    <Plate>
      {PALACE_ROWS.flatMap((line, row) =>
        line.map((char, column) => (
          <text
            key={`${String(row)}-${String(column)}`}
            x={(column + HALF) * PALACE_CELL}
            y={(row + HALF) * PALACE_CELL + PALACE_BASELINE}
            fontSize="14"
            textAnchor="middle"
            className="fill-current stroke-none font-display font-bold"
          >
            {char}
          </text>
        )),
      )}
      <path d="M1 1H119V119H1ZM30 1V119M90 1V119M1 30H119M1 90H119" strokeWidth="1.5" />
      <path d="M60 1V30M60 90V119M1 60H30M90 60H119" strokeWidth="1.5" />
      <polyline points={DIPPER} strokeWidth="1" />
      {DIPPER.split(' ').map((point) => {
        const [x, y] = point.split(',');
        return <circle key={point} cx={x} cy={y} r="2.6" fill="currentColor" stroke="none" />;
      })}
    </Plate>
  );
}
