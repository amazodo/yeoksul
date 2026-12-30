/**
 * 시각과 방향 (T13.6): 『協紀辨方書』 권32의 甲子일·乙丑일 표, 규칙끼리의 대조, 고르는 차례, 해와 날의 방향.
 */
import { BRANCHES, DAY_ACTIVITIES, STEMS, type Branch } from '@yeoksul/knowledge';
import { getDaypickRows } from '@yeoksul/knowledge/daypick';
import { describe, expect, it } from 'vitest';

import { branchRelationsOf } from '../ganji/relations';
import { ganjiAt, sexagenaryCycle } from '../ganji/sexagenary';
import { calendarDayOf, type CalendarDay, type DaypickTables } from './days';
import { guestDirections, joyDirections, directionYearOf, yearDirections } from './directions';
import { pickHours, readDayHour } from './hours';

const TABLES: DaypickTables = {
  officers: getDaypickRows('day-officers'),
  stars: getDaypickRows('day-stars'),
  activities: getDaypickRows('day-activities'),
  gods: getDaypickRows('day-gods'),
  words: getDaypickRows('day-words'),
  wishes: getDaypickRows('day-wishes'),
  hours: getDaypickRows('day-hours'),
  directions: getDaypickRows('day-directions'),
};
const BASE = calendarDayOf({ year: 2027, month: 3, day: 10 }, TABLES);
/** 간지만 바꾼 날 */
const dayAt = (index: number): CalendarDay => ({ ...BASE, ganji: ganjiAt(index) });

/** 권32의 두 날. 子시부터 한글 이름을 가나다 차례로 */
const BOOK_DAYS = [
  [
    '금궤',
    '대덕 일합 천을귀인',
    '백호 복성귀인 일록 일마 희신',
    '옥당 일형',
    '천뢰',
    '현무',
    '사명 오불우 일파',
    '구진 일해 천을귀인',
    '노공 청룡',
    '노공 명당 천관귀인',
    '순공 천형',
    '순공 주작',
  ],
  [
    '일합 천을귀인 천형',
    '복성귀인 주작',
    '금궤',
    '대덕 일록',
    '백호',
    '오불우 옥당',
    '노공 일해 천뢰',
    '노공 일파 현무',
    '사명 천관귀인 천을귀인',
    '구진',
    '순공 일형 청룡 희신',
    '명당 복성귀인 순공 일마',
  ],
];

describe('시각의 까닭 (T13.6)', () => {
  it('甲子일과 乙丑일의 열두 시가 권32의 표와 같다', () => {
    BOOK_DAYS.forEach((expected, index) => {
      const names = BRANCHES.map((branch) => {
        const { god, good, avoid } = readDayHour(dayAt(index), branch, TABLES);
        return [god, ...good, ...avoid]
          .map(({ korean }) => korean)
          .sort()
          .join(' ');
      });
      expect(names, String(index)).toEqual(
        expected.map((cell) => cell.split(' ').sort().join(' ')),
      );
    });
  });

  it('날과 시의 합·충·해가 엔진의 지지 관계와 같고, 오불우시는 시간이 일간을 극하는 때다', () => {
    const cellOf = (id: string, index: number) =>
      TABLES.hours.find((row) => row.id === id)?.branches?.[index];
    BRANCHES.forEach((day, index) => {
      const related = (kind: string) =>
        BRANCHES.filter((hour) => branchRelationsOf(day, hour).some((item) => item.kind === kind));
      expect(cellOf('dayUnion', index)).toBe(related('six-combination').join(''));
      expect(cellOf('dayClash', index)).toBe(related('clash').join(''));
      expect(cellOf('dayHarm', index)).toBe(related('harm').join(''));
    });
    const misfit = TABLES.hours.find((row) => row.id === 'misfit')?.stems ?? [];
    STEMS.forEach((_, index) => {
      // 일간에서 여섯 번째 뒤 천간(칠살)이 드는 시. 甲일 子시는 甲시다
      const hours = BRANCHES.filter(
        (_branch, hour) => (index * 2 + hour) % STEMS.length === (index + 6) % STEMS.length,
      );
      expect(misfit[index]).toBe(hours.join(''));
    });
  });

  it('고른 때는 그 일의 시각 안에 있고, 날과 부딪치는 때를 좋은 때로 꼽지 않는다', () => {
    const range = { marriage: '巳午未申酉', moving: '卯辰巳午未申' } as const;
    for (const { index } of sexagenaryCycle()) {
      const day = dayAt(index);
      for (const activity of ['marriage', 'moving'] as const) {
        const picks = pickHours(day, activity, TABLES);
        if (picks === null) throw new Error('시각이 없다');
        const clash: Branch = BRANCHES[(BRANCHES.indexOf(day.ganji.branch) + 6) % 12] ?? '子';
        for (const { branch, text } of picks.best) {
          expect(range[activity]).toContain(branch);
          expect(branch).not.toBe(clash);
          expect(text).not.toBe('');
        }
        expect(picks.best.map(({ branch }) => branch)).not.toContain(picks.avoid?.branch);
      }
    }
  });

  it('출산에는 시각을 고르지 않고, 다른 일에는 이름이 있다', () => {
    const labels = DAY_ACTIVITIES.map((activity) => pickHours(BASE, activity, TABLES)?.label);
    expect(labels.filter((label) => label === undefined)).toHaveLength(1);
    expect(pickHours(BASE, 'birth', TABLES)).toBeNull();
  });
});

describe('해와 날의 방향 (T13.6)', () => {
  it('해는 입춘에 바뀐다', () => {
    const yearOf = (month: number, day: number) =>
      directionYearOf(calendarDayOf({ year: 2027, month, day }, TABLES));
    expect([yearOf(1, 1), yearOf(2, 3), yearOf(2, 4), yearOf(12, 31)]).toEqual([
      2026, 2026, 2027, 2027,
    ]);
  });

  it('손으로 셈한 두 해: 2026 병오년, 2027 정미년', () => {
    const namesOf = (year: number) =>
      yearDirections(year, TABLES).map(({ row, directions }) => [row.korean, ...directions]);
    expect(namesOf(2026)).toEqual([
      ['세파', 'north'],
      ['태세', 'south'],
      ['삼살', 'north'],
      ['대장군', 'east'],
    ]);
    expect(namesOf(2027)).toEqual([
      ['세파', 'northeast'],
      ['태세', 'southwest'],
      ['삼살', 'west'],
      ['대장군', 'east'],
    ]);
  });

  it('손 없는 날에는 손이 없고, 기쁜 쪽은 날마다 하나다', () => {
    for (let day = 1; day <= 31; day += 1) {
      const calendar = calendarDayOf({ year: 2027, month: 1, day }, TABLES);
      expect(guestDirections(calendar, TABLES).directions.length === 0).toBe(calendar.sonless);
      expect(joyDirections(calendar, TABLES).directions).toHaveLength(1);
    }
  });
});
