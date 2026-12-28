import { getIchingRows } from '@yeoksul/knowledge/iching';

import {
  DIAL_CENTER,
  DIAL_SIZE,
  dividerPath,
  tickPath,
  windowPath,
} from '@/features/home/ganji-dial';

/** 고리의 경계 반지름 (바깥 → 안) */
const EDGE = { rim: 316, branch: 294, stem: 230, trigram: 174, core: 126 } as const;
/** 눈금 길이 */
const TICK = { short: 7, long: 14 } as const;
const BRANCH_COUNT = 12;
const STEM_COUNT = 10;
const FULL_TURN = 360;

/** 후천팔괘: 맨 위가 남쪽인 옛 그림의 차례 (남 → 남서 → 서 …, 시계 방향) */
const TRIGRAM_ORDER = ['li', 'kun', 'dui', 'qian', 'kan', 'gen', 'zhen', 'xun'] as const;
/** 괘의 가운뎃줄이 놓이는 반지름 (팔괘 고리의 가운데) */
const TRIGRAM_RADIUS = 150;
/** 괘 한 줄의 반너비, 끊긴 줄의 틈 반너비, 줄 사이 */
const LINE = { half: 17, gap: 3.5, step: 10 } as const;

const TRIGRAM_LINES = new Map<string, readonly number[]>(
  getIchingRows('trigrams').map((row) => [row.id, row.lines]),
);

/** 맨 위에 세운 괘 하나. 줄은 가운데(아래)에서 바깥(위)으로 놓인다 */
function trigramPath(lines: readonly number[]): string {
  const middle = DIAL_CENTER - TRIGRAM_RADIUS;
  const [left, right] = [DIAL_CENTER - LINE.half, DIAL_CENTER + LINE.half];
  return lines
    .map((line, index) => {
      const y = String(middle + (1 - index) * LINE.step);
      const [from, to] = [DIAL_CENTER - LINE.gap, DIAL_CENTER + LINE.gap].map(String);
      const broken = line === 1 ? '' : `H${from ?? ''}M${to ?? ''} ${y}`;
      return `M${String(left)} ${y}${broken}H${String(right)}`;
    })
    .join('');
}

/** 팔괘 고리 */
function Trigrams() {
  return (
    <g className="stroke-gold/80" strokeWidth="4">
      {TRIGRAM_ORDER.map((id, index) => (
        <path
          key={id}
          d={trigramPath(TRIGRAM_LINES.get(id) ?? [])}
          transform={`rotate(${String((index * FULL_TURN) / TRIGRAM_ORDER.length)} ${String(DIAL_CENTER)} ${String(DIAL_CENTER)})`}
        />
      ))}
    </g>
  );
}

/** 윤도의 움직이지 않는 판: 테두리, 육십갑자 눈금, 칸막이, 팔괘, 오늘의 글자가 들어오는 붉은 창 */
export function DialPlate() {
  return (
    <svg
      viewBox={`0 0 ${String(DIAL_SIZE)} ${String(DIAL_SIZE)}`}
      className="absolute inset-0 size-full"
      fill="none"
    >
      <circle cx={DIAL_CENTER} cy={DIAL_CENTER} r={EDGE.rim} className="fill-band" />
      <path d={windowPath(BRANCH_COUNT, EDGE.stem, EDGE.branch)} className="fill-seal" />
      <path d={windowPath(STEM_COUNT, EDGE.trigram, EDGE.stem)} className="fill-seal" />
      <g className="stroke-gold/45" strokeWidth="1.5">
        <path d={tickPath(EDGE.rim, TICK.short, TICK.long)} />
        <path d={dividerPath(BRANCH_COUNT, EDGE.stem, EDGE.branch)} />
        <path d={dividerPath(STEM_COUNT, EDGE.trigram, EDGE.stem)} />
        {[EDGE.branch, EDGE.stem, EDGE.trigram].map((radius) => (
          <circle key={radius} cx={DIAL_CENTER} cy={DIAL_CENTER} r={radius} />
        ))}
      </g>
      <Trigrams />
      <g className="stroke-gold" strokeWidth="3">
        <circle cx={DIAL_CENTER} cy={DIAL_CENTER} r={EDGE.rim} />
        <circle cx={DIAL_CENTER} cy={DIAL_CENTER} r={EDGE.core} />
      </g>
    </svg>
  );
}
