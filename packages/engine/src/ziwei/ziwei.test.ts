import { BRANCHES, STEMS, type Branch, type ZiweiStar } from '@yeoksul/knowledge';
import { getZiweiRows, listZiweiCards } from '@yeoksul/knowledge/ziwei';
import { describe, expect, it } from 'vitest';

import { calculateSaju } from '../saju/calculate';
import type { BirthInput } from '../types/input';
import { ziweiBirthOf, type ZiweiBirth } from './birth';
import {
  bodyPalaceOf,
  bureauOf,
  jamiBranchOf,
  lifePalaceOf,
  palaceOf,
  palaceStemOf,
  ziweiChartOf,
  type ZiweiTables,
} from './chart';
import { readZiweiNote, readZiweiStar, readZiweiTransform } from './reading';
import { scoreZiwei } from './score';

const TABLES: ZiweiTables = {
  palaces: getZiweiRows('ziwei-palaces'),
  stars: getZiweiRows('ziwei-stars'),
  yearStems: getZiweiRows('ziwei-year-stems'),
  yearBranches: getZiweiRows('ziwei-year-branches'),
  nayin: getZiweiRows('nayin'),
};
const CARDS = listZiweiCards();
const LUNAR_DAYS = 30;

/** 『자미두수전서』 권2의 국마다의 표를 옮긴 것: 子부터 亥까지 자미가 놓이는 음력 날 */
const JAMI_GRIDS: ReadonlyMap<number, string> = new Map([
  [2, '22,23|1,24,25|2,3,26,27|4,5,28,29|6,7,30|8,9|10,11|12,13|14,15|16,17|18,19|20,21'],
  [3, '25|2,28|3,9|6,8|1,9,11|4,12,14|7,15,17|10,18,20|13,21,23|16,24,26|19,27,29|22,30'],
  [4, '5|3,9|4,7,13|8,11,17|2,12,15,21|6,16,19,25|10,20,23,29|14,24,27|18,28|22|26|1'],
  [5, '7|4,12|5,9,17|10,14,22|3,15,19,27|8,20,24|1,13,25,29|6,18,30|11,23|16,28|21|2,26'],
  [6, '9,19|5,15,25|6,11,21|12,17,27|4,18,23|10,24,29|2,16,30|8,22|14,28|1,20|7,26|3,13'],
]);

/** 자미두수의 생년월일시 만들기 */
function birthOf(values: Partial<ZiweiBirth> & { month?: number; day?: number; leap?: boolean }) {
  const { month = 1, day = 1, leap = false, ...rest } = values;
  const lunar = { year: 1984, month, day, isLeapMonth: leap };
  return { yearStem: '甲', yearBranch: '子', hourBranch: '子', lunar, ...rest } as const;
}

/** 명반에서 별이 놓인 지지 */
function branchOfStar(birth: ZiweiBirth, id: ZiweiStar): Branch | undefined {
  const { palaces } = ziweiChartOf(birth, TABLES);
  return palaces.find(({ stars }) => stars.some(({ star }) => star.id === id))?.branch;
}

/** 양력 입력으로 계산한 결과 */
function calculated(year: number, month: number, day: number, hour: number | null, minute = 0) {
  const input: BirthInput = {
    date: { calendar: 'solar', year, month, day },
    time: hour === null ? { known: false } : { known: true, hour, minute },
    place: { region: 'KR', name: '서울', longitude: 126.978 },
    sex: 'female',
  };
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

describe('명궁과 신궁', () => {
  it('원문의 예와 같다: 정월 자시는 둘 다 寅, 축시는 명궁 丑과 신궁 卯', () => {
    expect(lifePalaceOf(birthOf({}))).toBe('寅');
    expect(bodyPalaceOf(birthOf({}))).toBe('寅');
    expect(lifePalaceOf(birthOf({ hourBranch: '丑' }))).toBe('丑');
    expect(bodyPalaceOf(birthOf({ hourBranch: '丑' }))).toBe('卯');
  });

  it('윤정월에 태어나면 이월로 세고, 좌보와 우필은 그달로 센다', () => {
    const leap = birthOf({ leap: true });
    expect(lifePalaceOf(leap)).toBe(lifePalaceOf(birthOf({ month: 2 })));
    expect(bodyPalaceOf(leap)).toBe(bodyPalaceOf(birthOf({ month: 2 })));
    expect(branchOfStar(leap, 'jwabo')).toBe('辰');
  });

  it('윤섣달도 열두 칸 안에서 돈다', () => {
    expect(lifePalaceOf(birthOf({ month: 12, leap: true }))).toBe('寅');
  });
});

describe('오행국', () => {
  it('해의 천간이 寅궁의 천간을 정한다', () => {
    const tigerStems = STEMS.map((stem) => palaceStemOf(stem, '寅')).join('');
    expect(tigerStems).toBe('丙戊庚壬甲丙戊庚壬甲');
    expect(palaceStemOf('甲', '丑')).toBe('丁');
  });

  it('원문의 예와 같다: 丙寅은 노중화라 화육국', () => {
    const bureau = bureauOf('甲', '寅', TABLES.nayin);
    expect(bureau.nayin.hanja).toBe('爐中火');
    expect(bureau.number).toBe(6);
  });

  it('해의 천간 열과 명궁 열둘 모두 국이 정해진다', () => {
    const numbers = STEMS.flatMap((stem) =>
      BRANCHES.map((branch) => bureauOf(stem, branch, TABLES.nayin).number),
    );
    expect(new Set(numbers)).toEqual(new Set([2, 3, 4, 5, 6]));
  });
});

describe('자미성의 자리', () => {
  it('원문의 표와 두 칸 말고 모두 같다 (두 칸은 입력본에서 날이 겹치거나 빠진 곳)', () => {
    const differences: string[] = [];
    for (const [bureau, grid] of JAMI_GRIDS) {
      const cells = grid.split('|').map((cell) => cell.split(',').map(Number));
      for (let day = 1; day <= LUNAR_DAYS; day += 1) {
        const listed = BRANCHES.filter((_, index) => cells[index]?.includes(day));
        const branch = jamiBranchOf(day, bureau);
        if (listed.join('') !== branch)
          differences.push(`${String(bureau)}국 ${String(day)}일 ${listed.join('')}`);
      }
    }
    // 木三局은 寅에 5 대신 9가 적혀 5가 없고 9가 두 번이다. 金四局은 30이 없다
    expect(differences).toEqual(['3국 5일 ', '3국 9일 寅辰', '4국 30일 ']);
  });
});

describe('별의 자리', () => {
  it('자미가 丑이면 천부는 卯이고, 寅과 申에서는 한자리에 있다', () => {
    const chartDay = (day: number) => birthOf({ day, hourBranch: '子' });
    // 화육국: 5일은 丑, 6일은 寅, 14일은 申
    expect(branchOfStar(chartDay(5), 'jami')).toBe('丑');
    expect(branchOfStar(chartDay(5), 'cheonbu')).toBe('卯');
    expect(branchOfStar(chartDay(6), 'cheonbu')).toBe('寅');
    expect(branchOfStar(chartDay(14), 'cheonbu')).toBe('申');
  });

  it('갑자년 정월 초하루 자시의 명반을 손으로 놓은 것과 같다', () => {
    const { palaces } = ziweiChartOf(birthOf({}), TABLES);
    const placed = palaces.map(({ branch, stars }) => {
      return `${branch}${stars.map(({ star }) => star.hanja).join(' ')}`;
    });
    // 화육국 초하루의 자미는 酉. 거꾸로 천기 申, 태양 午, 무곡 巳, 천동 辰, 염정 丑.
    // 천부는 마주 보는 未. 차례로 태음 申, 탐랑 酉, 거문 戌, 천상 亥, 천량 子, 칠살 丑, 파군 巳
    expect(placed).toEqual([
      '寅祿存 天馬 火星',
      '丑廉貞 七殺 陀羅 天魁',
      '子天梁',
      '亥天相 地劫 天空',
      '戌巨門 文昌 右弼 鈴星',
      '酉紫微 貪狼',
      '申天機 太陰',
      '未天府 天鉞',
      '午太陽',
      '巳武曲 破軍',
      '辰天同 文曲 左輔',
      '卯擎羊',
    ]);
  });

  it('별 스물넷이 한 번씩 놓이고 사화 넷이 한 번씩 붙는다', () => {
    for (const row of TABLES.yearStems) {
      const { palaces } = ziweiChartOf(birthOf({ yearStem: row.stem, day: 17 }), TABLES);
      const stars = palaces.flatMap((item) => item.stars);
      expect(new Set(stars.map(({ star }) => star.id)).size).toBe(TABLES.stars.length);
      expect(stars).toHaveLength(TABLES.stars.length);
      expect(stars.filter(({ transform }) => transform !== null)).toHaveLength(4);
      expect(palaces.filter(({ isBody }) => isBody)).toHaveLength(1);
    }
  });

  it('갑년생은 원문대로 염정이 화록이고 태양이 화기다', () => {
    const stars = ziweiChartOf(birthOf({}), TABLES).palaces.flatMap((item) => item.stars);
    const transformOf = (id: ZiweiStar) => stars.find(({ star }) => star.id === id)?.transform;
    expect([transformOf('yeomjeong'), transformOf('taeyang')]).toEqual(['nok', 'gi']);
  });
});

describe('점수', () => {
  it('갑자년 정월 초하루 자시를 손으로 센 것과 같다', () => {
    // 명궁 寅: 녹존 +8, 천마 +8, 화성 -8. 재백궁 戌: 문창 +4, 우필 +4, 영성 -4. 관록궁 午: 태양 화기 -4.
    // 천이궁 申: 없음. 명궁에 큰 별이 없어 밝기는 세지 않는다
    const { result, parts } = scoreZiwei(
      ziweiChartOf(birthOf({}), TABLES),
      getZiweiRows('ziwei-lights'),
    );
    expect(result).toEqual({ score: 68, grade: 'even' });
    expect(parts.map(({ palace, star, points }) => `${palace} ${star} ${String(points)}`)).toEqual([
      'ming nokjon 8',
      'ming cheonma 8',
      'ming hwaseong -8',
      'wealth munchang 4',
      'wealth ubil 4',
      'wealth yeongseong -4',
      'career taeyang -4',
    ]);
  });
});

describe('사주 결과에서 얻는 생년월일시', () => {
  it('시각을 모르면 명반을 세우지 않는다', () => {
    expect(ziweiBirthOf(calculated(1990, 5, 10, null))).toBeNull();
  });

  it('입춘과 음력 설 사이에 태어나면 앞 해로 센다', () => {
    // 1985-02-10: 입춘(2월 4일) 뒤라 사주는 乙丑년, 음력은 설(2월 20일) 앞이라 甲子년 섣달
    const result = calculated(1985, 2, 10, 12);
    expect(result.pillars.year.stem).toBe('乙');
    const birth = ziweiBirthOf(result);
    expect(birth?.yearStem).toBe('甲');
    expect(birth?.lunar).toMatchObject({ year: 1984, month: 12, day: 21 });
  });

  it('사주 시계로 밤 11시를 넘겨 태어나면 일주와 같이 다음 날로 센다', () => {
    const evening = ziweiBirthOf(calculated(1990, 5, 10, 22));
    const late = ziweiBirthOf(calculated(1990, 5, 10, 23, 45));
    expect(evening?.lunar).toMatchObject({ month: 4, day: 16 });
    expect(late?.lunar).toMatchObject({ month: 4, day: 17 });
    expect(late?.hourBranch).toBe('子');
  });
});

describe('문장', () => {
  it('별 스물여덟과 사화 넷, 안내 셋이 카드와 한 장씩 맞는다', () => {
    const { palaces } = ziweiChartOf(birthOf({}), TABLES);
    const stars = palaces.flatMap((item) => item.stars.map(({ star }) => star));
    const ids = [
      ...stars.map((star) => readZiweiStar(CARDS, star.id, 'easy').cardId),
      ...(['nok', 'gwon', 'gwa', 'gi'] as const).map(
        (id) => readZiweiTransform(CARDS, id, 'easy').cardId,
      ),
      ...(['empty', 'body', 'method'] as const).map(
        (id) => readZiweiNote(CARDS, id, 'easy').cardId,
      ),
    ];
    expect(new Set(ids)).toEqual(new Set(CARDS.map((card) => card.id)));
    expect(ids).toHaveLength(CARDS.length);
  });

  it('주성에는 해 볼 일이 있고 보조성에는 없다', () => {
    for (const star of TABLES.stars) {
      const { remedy } = readZiweiStar(CARDS, star.id, 'easy');
      expect(remedy !== null).toBe(star.kind === 'major');
    }
  });

  it('궁을 이름으로 찾는다', () => {
    expect(palaceOf(ziweiChartOf(birthOf({}), TABLES), 'travel').branch).toBe('申');
  });
});
