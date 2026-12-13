import { describe, expect, it } from 'vitest';

import {
  BRANCHES,
  FIVE_ELEMENTS,
  FULL_CIRCLE_DEGREES,
  SOLAR_TERM_COUNT,
  SOLAR_TERM_INTERVAL_DEGREES,
  STEMS,
  TEN_GOD_GROUPS,
  TEN_GODS,
} from './schema/constants';
import { KNOWLEDGE } from './generated/knowledge';
import { getTableRows } from './tables';

const stems = getTableRows('heavenly-stems');
const branches = getTableRows('earthly-branches');
const elements = getTableRows('five-elements');
const solarTerms = getTableRows('solar-terms');

const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const SIJIN_HOURS = 2;
const IPCHUN_LONGITUDE = 315;

/** 'HH:MM'을 자정부터의 분으로 */
function toMinutes(clock: string): number {
  const [hours, minutes] = clock.split(':').map(Number);
  return (hours ?? 0) * MINUTES_PER_HOUR + (minutes ?? 0);
}

describe('천간 테이블', () => {
  it('순서가 기호 어휘(STEMS)와 같고 음양이 양부터 번갈아 온다', () => {
    expect(stems.map((row) => row.stem)).toEqual([...STEMS]);
    expect(stems.map((row) => row.order)).toEqual(stems.map((_, index) => index + 1));
    stems.forEach((row, index) => {
      expect(row.yinYang).toBe(index % 2 === 0 ? 'yang' : 'yin');
    });
  });

  it('두 개씩 같은 오행을 이루며 상생 순서(목화토금수)로 놓인다', () => {
    stems.forEach((row, index) => {
      expect(row.element).toBe(FIVE_ELEMENTS[Math.floor(index / 2)]);
    });
  });
});

describe('지지 테이블', () => {
  it('순서가 기호 어휘(BRANCHES)와 같고 음양이 양부터 번갈아 온다', () => {
    expect(branches.map((row) => row.branch)).toEqual([...BRANCHES]);
    branches.forEach((row, index) => {
      expect(row.yinYang).toBe(index % 2 === 0 ? 'yang' : 'yin');
    });
  });

  it('지지 오행이 『명리약언』 인용(SJ-P18)과 같다: 寅卯 목, 巳午 화, 申酉 금, 亥子 수, 辰戌丑未 토', () => {
    const expected: Record<string, string> = {
      寅: 'wood',
      卯: 'wood',
      巳: 'fire',
      午: 'fire',
      申: 'metal',
      酉: 'metal',
      亥: 'water',
      子: 'water',
      辰: 'earth',
      戌: 'earth',
      丑: 'earth',
      未: 'earth',
    };
    for (const row of branches) expect(row.element).toBe(expected[row.branch]);
  });

  it('시진이 子 23시부터 2시간씩 빈틈없이 이어진다', () => {
    expect(branches[0]?.hourStart).toBe('23:00');
    branches.forEach((row, index) => {
      const next = branches[(index + 1) % branches.length];
      expect(row.hourEnd).toBe(next?.hourStart);
      const span =
        (toMinutes(row.hourEnd) - toMinutes(row.hourStart) + HOURS_PER_DAY * MINUTES_PER_HOUR) %
        (HOURS_PER_DAY * MINUTES_PER_HOUR);
      expect(span).toBe(SIJIN_HOURS * MINUTES_PER_HOUR);
    });
  });

  it('월 순서는 寅월이 1, 丑월이 12이고, 그 달을 여는 절기가 같은 달의 절(節)이다', () => {
    const byOrder = [...branches].sort((a, b) => a.monthOrder - b.monthOrder);
    expect(byOrder.map((row) => row.branch).join('')).toBe('寅卯辰巳午未申酉戌亥子丑');
    for (const row of branches) {
      const term = solarTerms.find((item) => item.id === row.monthStartTerm);
      expect(term?.kind).toBe('jeol');
      expect(term?.monthBranch).toBe(row.branch);
    }
  });
});

describe('24절기 테이블', () => {
  it('입춘 315°부터 15°씩, 절과 중기가 번갈아 온다', () => {
    expect(solarTerms).toHaveLength(SOLAR_TERM_COUNT);
    solarTerms.forEach((row, index) => {
      expect(row.order).toBe(index + 1);
      expect(row.longitude).toBe(
        (IPCHUN_LONGITUDE + index * SOLAR_TERM_INTERVAL_DEGREES) % FULL_CIRCLE_DEGREES,
      );
      expect(row.kind).toBe(index % 2 === 0 ? 'jeol' : 'junggi');
    });
  });

  it('중기는 앞 절과 같은 달에 속하고, 절은 寅월부터 丑월까지 차례로 달을 연다', () => {
    const jeolBranches = solarTerms
      .filter((row) => row.kind === 'jeol')
      .map((row) => row.monthBranch);
    expect(jeolBranches.join('')).toBe('寅卯辰巳午未申酉戌亥子丑');
    solarTerms.forEach((row, index) => {
      if (row.kind === 'junggi') expect(row.monthBranch).toBe(solarTerms[index - 1]?.monthBranch);
    });
  });

  it('천문연구원 응답 예시와 황경이 일치한다 (DV-D02: 경칩 345°, 춘분 0°)', () => {
    expect(solarTerms.find((row) => row.korean === '경칩')?.longitude).toBe(345);
    expect(solarTerms.find((row) => row.korean === '춘분')?.longitude).toBe(0);
  });
});

describe('오행 테이블', () => {
  it('상생이 목화토금수 순서로 한 바퀴 돌고, 상극은 상생을 한 칸 건너뛴다', () => {
    expect(elements.map((row) => row.element)).toEqual([...FIVE_ELEMENTS]);
    elements.forEach((row, index) => {
      const next = FIVE_ELEMENTS[(index + 1) % FIVE_ELEMENTS.length];
      const afterNext = FIVE_ELEMENTS[(index + 2) % FIVE_ELEMENTS.length];
      expect(row.generates).toBe(next);
      expect(row.controls).toBe(afterNext);
    });
  });
});

describe('십신 테이블', () => {
  const tenGods = getTableRows('ten-gods');

  it('ID 순서가 기호 어휘(TEN_GODS)와 같고, 오행 관계 × 음양 일치 조합이 모두 다르다', () => {
    expect(tenGods.map((row) => row.id)).toEqual([...TEN_GODS]);
    const keys = tenGods.map((row) => `${row.relation}:${String(row.samePolarity)}`);
    expect(new Set(keys).size).toBe(TEN_GODS.length);
  });

  it('묶음마다 두 개씩, 같은 오행 관계에서 음양 같음·다름으로 나뉜다', () => {
    for (const group of TEN_GOD_GROUPS) {
      const members = tenGods.filter((row) => row.group === group);
      expect(members).toHaveLength(2);
      expect(new Set(members.map((row) => row.relation)).size).toBe(1);
      expect(members.map((row) => row.samePolarity).sort()).toEqual([false, true]);
    }
  });

  it('음양이 같은 쪽은 비견·식신·편재·편관·편인이다 (SJ-P36)', () => {
    const same = tenGods.filter((row) => row.samePolarity).map((row) => row.korean);
    expect(same).toEqual(['비견', '식신', '편재', '편관', '편인']);
  });

  it('용어집에 십신 10종 항목이 모두 있다', () => {
    const glossaryIds = new Set(
      KNOWLEDGE.glossaries.flatMap((glossary) => glossary.entries.map((entry) => entry.id)),
    );
    expect(TEN_GODS.filter((id) => !glossaryIds.has(id))).toEqual([]);
  });
});

describe('getTableRows', () => {
  it('없는 변형을 요청하면 오류를 낸다', () => {
    expect(() => getTableRows('heavenly-stems', 'no-such-variant')).toThrow(
      '지식 테이블을 찾을 수 없습니다',
    );
  });
});
