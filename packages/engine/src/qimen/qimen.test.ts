import { getQimenRows } from '@yeoksul/knowledge/qimen';
import { BRANCHES, getTableRows, QIMEN_PURPOSES, STEMS } from '@yeoksul/knowledge';
import type { Branch, Stem } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { calendarDateOf, epochDayOf } from '../calendar/gregorian';
import { ganjiAt, ganjiIndex, type Ganji } from '../ganji';
import { qimenBureauOf, qimenYuanOf } from './bureau';
import { qimenPlateOf, type QimenPalace, type QimenPlate, type QimenTables } from './plate';
import { qimenHourReading, qimenHoursOf } from './reading';

const TABLES: QimenTables = {
  terms: getQimenRows('qimen-terms'),
  doors: getQimenRows('qimen-doors'),
  stars: getQimenRows('qimen-stars'),
  spirits: getQimenRows('qimen-spirits'),
  wonders: getQimenRows('qimen-wonders'),
  pairs: getQimenRows('qimen-pairs'),
  hours: getQimenRows('qimen-hours'),
  purposes: getQimenRows('qimen-purposes'),
};

function ganjiOf(text: string): Ganji {
  const [stem, branch] = Array.from(text) as [Stem, Branch];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** '양1국 乙丑' 꼴의 판 */
function plateOf(forward: boolean, number: number, hour: string): QimenPlate {
  return qimenPlateOf({ forward, number }, ganjiOf(hour), TABLES);
}

function at(plate: QimenPlate, palace: number): QimenPalace {
  const found = plate.palaces.find((item) => item.palace === palace);
  if (found === undefined) throw new Error(`없는 자리: ${String(palace)}`);
  return found;
}

describe('국수', () => {
  it('절기 스물넷이 다 있고 동지부터 망종까지가 양둔이다', () => {
    const names = getTableRows('solar-terms').map(({ id }) => id);
    expect(TABLES.terms.map(({ id }) => id)).toEqual(names);
    const forward = TABLES.terms.filter((term) => term.forward).map(({ korean }) => korean);
    expect(forward).toHaveLength(12);
    expect(forward).toContain('동지');
    expect(forward).toContain('망종');
    expect(forward).not.toContain('하지');
  });

  it('절기 안에서 원이 바뀔 때마다 양둔은 여섯씩, 음둔은 여섯씩 거꾸로 간다', () => {
    for (const { korean, forward, upper, middle, lower } of TABLES.terms) {
      const step = forward ? 6 : 3;
      expect((middle - upper + 9) % 9, korean).toBe(step);
      expect((lower - middle + 9) % 9, korean).toBe(step);
    }
  });

  it('원은 甲·己로 시작하는 닷새의 첫날로 정한다', () => {
    expect(qimenYuanOf(ganjiOf('甲子'))).toBe('upper');
    expect(qimenYuanOf(ganjiOf('戊辰'))).toBe('upper');
    expect(qimenYuanOf(ganjiOf('己巳'))).toBe('middle');
    expect(qimenYuanOf(ganjiOf('甲戌'))).toBe('lower');
    expect(qimenYuanOf(ganjiOf('己卯'))).toBe('upper');
    expect(qimenYuanOf(ganjiOf('甲申'))).toBe('middle');
    expect(qimenYuanOf(ganjiOf('丁酉'))).toBe('upper');
    expect(qimenYuanOf(ganjiOf('己丑'))).toBe('lower');
  });
});

describe('판: 『遁甲演義』의 예제', () => {
  it('양둔 1국', () => {
    const second = plateOf(true, 1, '乙丑');
    expect(at(second, 9).stars[0]?.hanja).toBe('天蓬');
    expect(at(second, 2).door.hanja).toBe('休門');
    const third = plateOf(true, 1, '丙寅');
    expect(at(third, 8).stars[0]?.hanja).toBe('天蓬');
    expect(at(third, 3).door.hanja).toBe('休門');
    expect(at(third, 8).door.hanja).toBe('開門');
    const spirits = [8, 1, 6, 4, 9].map((palace) => at(third, palace).spirit.hanja);
    expect(spirits).toEqual(['直符', '九天', '九地', '太陰', '六合']);
    const seventh = plateOf(true, 1, '庚午');
    expect(at(seventh, 7).ground).toEqual(['丁']);
    expect(at(seventh, 7).door.hanja).toBe('休門');
    const later = plateOf(true, 1, '辛卯');
    expect(at(later, 4).stars[0]?.hanja).toBe('天沖');
    expect(at(later, 1).door.hanja).toBe('傷門');
    expect(at(later, 2)).toMatchObject({ door: { hanja: '開門' } });
    expect(at(later, 2).sky).toContain('乙');
    expect(at(later, 2).ground).toContain('己');
  });

  it('음둔 9국 丙寅時: 신이 거꾸로 돈다', () => {
    const plate = plateOf(false, 9, '丙寅');
    expect(at(plate, 2).stars[0]?.hanja).toBe('天英');
    expect(at(plate, 7).door.hanja).toBe('景門');
    expect(at(plate, 8)).toMatchObject({ door: { hanja: '開門' }, sky: ['乙'], ground: ['己'] });
    const spirits = [2, 7, 6, 4, 3].map((palace) => at(plate, palace).spirit.hanja);
    expect(spirits).toEqual(['直符', '九天', '九地', '太陰', '六合']);
  });

  it('양둔 4국, 음둔 6국, 양둔 7국, 음둔 4국', () => {
    const fourth = plateOf(true, 4, '乙酉');
    expect(at(fourth, 7).door.hanja).toBe('開門');
    expect(at(fourth, 1)).toMatchObject({ door: { hanja: '生門' }, ground: ['丁'] });
    expect(at(fourth, 1).sky).toContain('丙');
    const sixth = plateOf(false, 6, '庚申');
    expect(at(sixth, 4)).toMatchObject({ door: { hanja: '休門' }, ground: ['庚'] });
    expect(at(sixth, 4).stars[0]?.hanja).toBe('天蓬');
    expect(at(sixth, 9)).toMatchObject({ door: { hanja: '生門' }, sky: ['丙'], ground: ['丁'] });
    const seventh = plateOf(true, 7, '丙子');
    expect(at(seventh, 2).stars[0]?.hanja).toBe('天任');
    expect(at(seventh, 1).door.hanja).toBe('生門');
    expect(at(seventh, 6)).toMatchObject({
      door: { hanja: '休門' },
      sky: ['丁'],
      spirit: { hanja: '太陰' },
    });
    expect(at(plateOf(false, 4, '庚寅'), 6).sky).toContain('丙');
  });

  it('甲이 든 시에는 별과 문이 모두 제자리다', () => {
    for (const hour of ['甲子', '甲戌', '甲申', '甲午', '甲辰', '甲寅']) {
      for (let number = 1; number <= 9; number += 1) {
        const plate = plateOf(true, number, hour);
        expect([plate.starTurn, plate.doorTurn], hour).toEqual([0, 0]);
      }
    }
  });

  it('어느 국 어느 시든 문·신은 여덟, 별은 아홉, 천간은 아홉이 한 번씩 나온다', () => {
    const bureaus = [true, false].flatMap((forward) =>
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => ({ forward, number })),
    );
    for (const bureau of bureaus) {
      for (let index = 0; index < 60; index += 1) {
        const { palaces } = qimenPlateOf(bureau, ganjiAt(index), TABLES);
        expect(new Set(palaces.map(({ door }) => door.id)).size).toBe(8);
        expect(new Set(palaces.map(({ spirit }) => spirit.id)).size).toBe(8);
        expect(new Set(palaces.flatMap(({ stars }) => stars.map(({ id }) => id))).size).toBe(9);
        expect(new Set(palaces.flatMap(({ sky }) => sky)).size).toBe(9);
        expect(new Set(palaces.flatMap(({ ground }) => ground)).size).toBe(9);
      }
    }
  });
});

describe('어느 날 어느 시', () => {
  it('요즘 책의 예: 2026년 3월 24일 巳시는 춘분 상원 양둔 3국이다', () => {
    const bureau = qimenBureauOf({ year: 2026, month: 3, day: 24 }, '巳', TABLES.terms);
    expect(bureau).toMatchObject({ forward: true, number: 3, yuan: 'upper' });
    expect(bureau.term.korean).toBe('춘분');
    expect(`${bureau.day.stem}${bureau.day.branch}`).toBe('丁酉');
    expect(`${bureau.hour.stem}${bureau.hour.branch}`).toBe('乙巳');
    const plate = qimenPlateOf(bureau, bureau.hour, TABLES);
    const doors = [1, 2, 3, 4, 6, 7, 8, 9].map((palace) => at(plate, palace).door.hanja[0]);
    expect(doors.join('')).toBe('死傷開休景杜驚生');
    const stars = [1, 2, 3, 4, 6, 7, 8, 9].map((palace) => at(plate, palace).stars[0]?.hanja[1]);
    expect(stars.join('')).toBe('任柱輔英蓬心沖芮');
    const spirits = [2, 3, 8, 9].map((palace) => at(plate, palace).spirit.hanja);
    expect(spirits).toEqual(['直符', '玄武', '白虎', '九天']);
  });

  it('절기는 그 시의 가운데 순간에 든 것을 쓴다: 하지가 드는 날 앞뒤로 양둔과 음둔이 갈린다', () => {
    const forwards = BRANCHES.map(
      (branch) => qimenBureauOf({ year: 2026, month: 6, day: 21 }, branch, TABLES.terms).forward,
    );
    // 2026년 하지는 6월 21일 17시 24분(한국 표준시)
    expect(forwards.filter(Boolean)).toHaveLength(9);
    expect(forwards.slice(0, 9).every(Boolean)).toBe(true);
  });

  it('때와 날이 부딪치는 시는 날의 천간마다 정해져 있다', () => {
    // 己일은 乙丑과 乙亥, 庚일은 丙子와 丙戌로 두 번 든다 (day-hours 표의 五不遇와 같다)
    const expected = [
      '庚午',
      '辛巳',
      '壬辰',
      '癸卯',
      '甲寅',
      '乙丑乙亥',
      '丙子丙戌',
      '丁酉',
      '戊申',
      '己未',
    ];
    STEMS.forEach((_, index) => {
      const day = ganjiAt(index);
      const clashes = Array.from({ length: 12 }, (_hour, hour) =>
        ganjiAt(index * 12 + hour),
      ).filter((hour) =>
        qimenHoursOf(day, hour, { starTurn: 1, doorTurn: 1 }, TABLES.hours).some(
          ({ row }) => row.id === 'clash',
        ),
      );
      expect(clashes.map(({ stem, branch }) => `${stem}${branch}`).join('')).toBe(expected[index]);
    });
  });
});

describe('할 일에 견준 점수', () => {
  const start = epochDayOf({ year: 2026, month: 1, day: 1 });
  const readings = QIMEN_PURPOSES.flatMap((purpose) =>
    Array.from({ length: 365 }, (_, day) => day).flatMap((day) =>
      (['卯', '午', '酉'] as const).map((branch) =>
        qimenHourReading(calendarDateOf(start + day), branch, purpose, TABLES),
      ),
    ),
  );

  it('할 일의 문은 언제나 여덟 쪽 가운데 하나이고 점수는 좋은 차례다', () => {
    for (const { readings: ways } of readings) {
      expect(ways.filter(({ matched }) => matched)).toHaveLength(1);
      const scores = ways.map(({ score }) => score);
      expect(scores).toEqual([...scores].sort((a, b) => b - a));
    }
  });

  it('1년을 셈하면 다섯 등급이 모두 나오고, 대개는 권할 만한 쪽이 있다', () => {
    const grades = new Set(readings.flatMap((item) => item.readings.map(({ grade }) => grade)));
    expect(grades.size).toBe(5);
    const good = readings.filter((item) => (item.readings[0]?.score ?? 0) >= 70);
    expect(good.length / readings.length).toBeGreaterThan(0.85);
  });

  it('멈춘 문과 놀라는 문은 가장 좋은 쪽이 되지 않는다', () => {
    const tops = readings.map((item) => item.readings[0]?.place.door.id);
    expect(tops.filter((door) => door === 'still' || door === 'fright')).toEqual([]);
  });
});
