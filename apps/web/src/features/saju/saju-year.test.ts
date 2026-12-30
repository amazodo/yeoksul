/** 사주의 한 해와 달력의 한 해가 어긋나는 때 (T18.5): 다음 해를 보이는 때, '올해'라고 부르지 않는 때 */
import { describe, expect, it } from 'vitest';

import { ipchunLabelOf, nextYearOf, thisYearOf, yearNoteOf } from './saju-year';

const RANGE = { last: 2090 };

/** 한국 시각 → 순간 */
function korea(year: number, month: number, day: number, hour = 12, minute = 0) {
  return { epochMilliseconds: Date.UTC(year, month - 1, day, hour - 9, minute) };
}

/** 그 순간에 화면이 쓰는 해들 */
function yearsAt(now: { epochMilliseconds: number }, currentYear: number) {
  return {
    currentYear,
    thisYear: thisYearOf(currentYear, now),
    nextYear: nextYearOf(currentYear, RANGE, now),
  };
}

describe('사주의 한 해와 달력의 한 해', () => {
  it('11월까지는 다음 해가 없고, 12월 1일 한국의 자정부터 다음 해를 함께 본다', () => {
    expect(yearsAt(korea(2026, 11, 30, 23, 59), 2026)).toMatchObject({
      thisYear: 2026,
      nextYear: null,
    });
    expect(yearsAt(korea(2026, 12, 1, 0, 0), 2026)).toMatchObject({
      thisYear: 2026,
      nextYear: 2027,
    });
  });

  it("새해 첫날부터 입춘까지는 2026년을 '올해'라고 부르지 않고 2027년을 함께 본다", () => {
    expect(yearsAt(korea(2027, 1, 1, 0, 0), 2026)).toMatchObject({
      thisYear: null,
      nextYear: 2027,
    });
    // 입춘이 지나면 사주 연도도 2027년이다
    expect(yearsAt(korea(2027, 2, 5), 2027)).toMatchObject({ thisYear: 2027, nextYear: null });
  });

  it('해를 모르거나 고를 수 있는 마지막 해면 다음 해가 없다', () => {
    expect(nextYearOf(null, null, korea(2026, 12, 29))).toBeNull();
    expect(nextYearOf(2026, { last: 2026 }, korea(2026, 12, 29))).toBeNull();
    expect(thisYearOf(null, korea(2026, 12, 29))).toBeNull();
  });

  it('언제부터, 언제까지의 운인지 적는다. 헷갈릴 일이 없으면 적지 않는다', () => {
    expect(ipchunLabelOf(2027)).toBe('2월 4일');
    const december = yearsAt(korea(2026, 12, 29), 2026);
    expect(yearNoteOf(2026, december)).toBeNull();
    expect(yearNoteOf(2027, december)).toBe(
      '사주의 한 해는 설이 아니라 2월에 바뀌어서, 2월 4일부터 들어오는 운이에요. 2026년에 이어 불의 기운이 드는 해라 닮은 점이 많아요.',
    );
    // 2028년(戊申)은 흙의 기운이라 2027년(丁未)과 닮았다고 하지 않는다
    expect(yearNoteOf(2028, yearsAt(korea(2027, 12, 29), 2027))).toBe(
      '사주의 한 해는 설이 아니라 2월에 바뀌어서, 2월 4일부터 들어오는 운이에요.',
    );
    const january = yearsAt(korea(2027, 1, 10), 2026);
    expect(yearNoteOf(2026, january)).toBe(
      '사주의 한 해는 설이 아니라 2월에 바뀌어서, 2월 4일 전까지는 아직 2026년의 운이에요.',
    );
    expect(yearNoteOf(2027, january)).toContain('2월 4일부터');
    expect(yearNoteOf(2030, january)).toBeNull();
    expect(yearNoteOf(null, january)).toBeNull();
    expect(yearNoteOf(2026, yearsAt(korea(2026, 6, 1), 2026))).toBeNull();
  });
});
