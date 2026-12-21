import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { BRANCHES, STEMS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { solarTermsOfYear } from '../calendar/solar-terms';
import { formatGanji, ganjiAt } from '../ganji/sexagenary';
import { resolveLocalTime } from '../time/timezone';
import type { LocalDateTime, UtcInstant } from '../types/calendar';
import {
  dayPillarOf,
  fourPillarsOf,
  hourBranchOf,
  hourPillarOf,
  monthPillarOf,
  type PillarSettings,
  yearPillarOf,
} from './four-pillars';

const LUNAR_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/kasi-lunar',
);
const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;

const JEONG: PillarSettings = { jasiRule: 'jeongJasi', trueSolarTime: 'off' };
const YA: PillarSettings = { jasiRule: 'yaJasi', trueSolarTime: 'off' };

/** 현지 시계 시각 → UTC 순간 (기본 해석) */
function instantOf(local: LocalDateTime): UtcInstant {
  const result = resolveLocalTime(local);
  if (!result.ok) throw new Error(result.error.code);
  return result.value.instant;
}

/** 순간을 밀리초만큼 옮긴다 */
function shift(instant: UtcInstant, milliseconds: number): UtcInstant {
  return { epochMilliseconds: instant.epochMilliseconds + milliseconds };
}

/** 4주를 '甲子 …' 네 글자쌍으로 */
function pillarsText(instant: UtcInstant, longitude: number, settings: PillarSettings): string {
  const { year, month, day, hour } = fourPillarsOf(instant, longitude, settings).pillars;
  return [year, month, day, hour].map(formatGanji).join(' ');
}

describe('일주 — KASI 일진 대조 (NFR-ACC-01)', () => {
  it('1908~2050년 52,231일 모두 일치', () => {
    let compared = 0;
    const mismatches: string[] = [];
    for (const name of readdirSync(LUNAR_DIR).filter((file) => /^days\.\d{4}\.csv$/.test(file))) {
      const [, ...lines] = readFileSync(join(LUNAR_DIR, name), 'utf8').trim().split('\n');
      for (const line of lines) {
        const [solarDate = '', , , , , dayGanji] = line.split(',');
        const [year = 0, month = 0, day = 0] = solarDate.split('-').map(Number);
        compared += 1;
        if (formatGanji(dayPillarOf({ year, month, day })) !== dayGanji) mismatches.push(line);
      }
    }
    expect(mismatches).toEqual([]);
    expect(compared).toBe(52_231);
  });
});

describe('연주 — 입춘 기준 (FR-CAL-05)', () => {
  it('사주 연도의 간지: 1984 甲子, 2000 庚辰, 1908 戊申, 2050 庚午', () => {
    expect(formatGanji(yearPillarOf(1984))).toBe('甲子');
    expect(formatGanji(yearPillarOf(2000))).toBe('庚辰');
    expect(formatGanji(yearPillarOf(1908))).toBe('戊申');
    expect(formatGanji(yearPillarOf(2050))).toBe('庚午');
  });

  it.each([1908, 1950, 2000, 2024, 2050])(
    '%i년 입춘 1밀리초 전은 전해, 입춘 순간은 그해',
    (year) => {
      const ipchun = solarTermsOfYear(year).find((moment) => moment.term.id === 'ipchun');
      if (ipchun === undefined) throw new Error('입춘 없음');
      const before = fourPillarsOf(shift(ipchun.instant, -1), 135, JEONG);
      const at = fourPillarsOf(ipchun.instant, 135, JEONG);
      expect(before.sajuYear).toBe(year - 1);
      expect(at.sajuYear).toBe(year);
      expect(before.pillars.month.branch).toBe('丑');
      expect(at.pillars.month.branch).toBe('寅');
    },
  );
});

describe('월주 — 12절 기준, 월간은 연간에 따라 (FR-CAL-06)', () => {
  it('오호둔: 甲己년 丙寅, 乙庚년 戊寅, 丙辛년 庚寅, 丁壬년 壬寅, 戊癸년 甲寅', () => {
    const firstMonths = Array.from({ length: 10 }, (_, offset) =>
      formatGanji(monthPillarOf(1984 + offset, '寅')),
    );
    expect(firstMonths).toEqual([
      '丙寅',
      '戊寅',
      '庚寅',
      '壬寅',
      '甲寅',
      '丙寅',
      '戊寅',
      '庚寅',
      '壬寅',
      '甲寅',
    ]);
  });

  it('한 사주 연도의 12달은 寅월부터 丑월까지 간지가 하나씩 이어진다 (甲子년: 丙寅 … 丁丑)', () => {
    const months = [
      '寅',
      '卯',
      '辰',
      '巳',
      '午',
      '未',
      '申',
      '酉',
      '戌',
      '亥',
      '子',
      '丑',
    ] as const;
    expect(months.map((branch) => formatGanji(monthPillarOf(1984, branch)))).toEqual([
      '丙寅',
      '丁卯',
      '戊辰',
      '己巳',
      '庚午',
      '辛未',
      '壬申',
      '癸酉',
      '甲戌',
      '乙亥',
      '丙子',
      '丁丑',
    ]);
  });

  it.each([1950, 2000, 2024])('%i년 12절 각각 1밀리초 전은 앞 달, 절입 순간은 새 달', (year) => {
    const jeols = solarTermsOfYear(year).filter((moment) => moment.term.kind === 'jeol');
    expect(jeols).toHaveLength(12);
    for (const jeol of jeols) {
      const before = fourPillarsOf(shift(jeol.instant, -1), 135, JEONG).pillars.month;
      const at = fourPillarsOf(jeol.instant, 135, JEONG).pillars.month;
      expect(at.branch).toBe(jeol.term.monthBranch);
      expect(at.index).toBe((before.index + 1) % 60);
    }
  });

  it('절입은 UTC 순간으로 비교하고 진태양시를 적용하지 않는다 (D8)', () => {
    const ipchun = solarTermsOfYear(2024).find((moment) => moment.term.id === 'ipchun');
    if (ipchun === undefined) throw new Error('입춘 없음');
    const afterByTenMinutes = shift(ipchun.instant, 10 * MINUTE_MS);
    const withLongitude = fourPillarsOf(afterByTenMinutes, 126.98, {
      ...JEONG,
      trueSolarTime: 'longitude',
    });
    expect(withLongitude.sajuYear).toBe(2024);
    expect(formatGanji(withLongitude.pillars.month)).toBe('丙寅');
  });
});

describe('시주 — 시진 + 일간 (FR-CAL-08)', () => {
  it('시진 경계: 22:59:59.999 亥, 23:00 子, 00:59 子, 01:00 丑, 11:00 午, 12:59 午', () => {
    expect(hourBranchOf(23 * HOUR_MS - 1)).toBe('亥');
    expect(hourBranchOf(23 * HOUR_MS)).toBe('子');
    expect(hourBranchOf(0)).toBe('子');
    expect(hourBranchOf(HOUR_MS - 1)).toBe('子');
    expect(hourBranchOf(HOUR_MS)).toBe('丑');
    expect(hourBranchOf(11 * HOUR_MS)).toBe('午');
    expect(hourBranchOf(13 * HOUR_MS - 1)).toBe('午');
  });

  it('12시진 × 10일간 = 120개가 오서둔 표와 같다 (甲己 甲子, 乙庚 丙子, 丙辛 戊子, 丁壬 庚子, 戊癸 壬子)', () => {
    const firstHourStem = ['甲', '丙', '戊', '庚', '壬'] as const;
    for (const [stemIndex, stem] of STEMS.entries()) {
      const dayPillar = ganjiAt(stemIndex);
      expect(dayPillar.stem).toBe(stem);
      const start = STEMS.indexOf(firstHourStem[stemIndex % 5] ?? '甲');
      for (const [branchIndex, branch] of BRANCHES.entries()) {
        const hour = hourPillarOf(dayPillar, branch);
        expect(hour.branch).toBe(branch);
        expect(hour.stem).toBe(STEMS[(start + branchIndex) % 10]);
      }
    }
  });
});

describe('자시 규칙 (FR-CAL-04)', () => {
  // 2000-01-01 戊午일, 2000-01-02 己未일. 표준시 모드라 시계 그대로 계산한다
  it.each([
    ['22:59 — 두 규칙 모두 戊午일 癸亥시', 22, 59, '戊午 癸亥', '戊午 癸亥'],
    ['23:00 — 정자시 己未일, 야자시 戊午일, 시주는 모두 甲子', 23, 0, '己未 甲子', '戊午 甲子'],
    ['23:59 — 위와 같음', 23, 59, '己未 甲子', '戊午 甲子'],
  ])('%s', (_, hour, minute, jeong, ya) => {
    const instant = instantOf({ year: 2000, month: 1, day: 1, hour, minute });
    expect(pillarsText(instant, 135, JEONG).slice(-5)).toBe(jeong);
    expect(pillarsText(instant, 135, YA).slice(-5)).toBe(ya);
  });

  it('00:00·00:59 — 두 규칙 모두 己未일 甲子시, 01:00은 乙丑시', () => {
    for (const settings of [JEONG, YA]) {
      const midnight = instantOf({ year: 2000, month: 1, day: 2, hour: 0, minute: 0 });
      const late = instantOf({ year: 2000, month: 1, day: 2, hour: 0, minute: 59 });
      const chuk = instantOf({ year: 2000, month: 1, day: 2, hour: 1, minute: 0 });
      expect(pillarsText(midnight, 135, settings).slice(-5)).toBe('己未 甲子');
      expect(pillarsText(late, 135, settings).slice(-5)).toBe('己未 甲子');
      expect(pillarsText(chuk, 135, settings).slice(-5)).toBe('己未 乙丑');
    }
  });

  it('23시대 여부와 일주 날짜를 함께 돌려준다', () => {
    const instant = instantOf({ year: 2000, month: 1, day: 1, hour: 23, minute: 30 });
    expect(fourPillarsOf(instant, 135, JEONG)).toMatchObject({
      isLateJasi: true,
      dayDate: { year: 2000, month: 1, day: 2 },
    });
    expect(fourPillarsOf(instant, 135, YA).dayDate).toEqual({ year: 2000, month: 1, day: 1 });
  });
});

describe('일·시 경계는 지방평균태양시 기준 (PLAN T1.8)', () => {
  const seoul = 126.98; // 보정 약 −32분
  const longitude: PillarSettings = { jasiRule: 'jeongJasi', trueSolarTime: 'longitude' };

  it('서울 표준시 23:20 → 진태양시 22:48이라 亥시, 일진은 그날', () => {
    const instant = instantOf({ year: 2000, month: 1, day: 1, hour: 23, minute: 20 });
    expect(pillarsText(instant, seoul, longitude).slice(-5)).toBe('戊午 癸亥');
    expect(pillarsText(instant, seoul, JEONG).slice(-5)).toBe('己未 甲子');
  });

  it('서울 표준시 1월 2일 00:10 → 진태양시 1월 1일 23:38: 정자시 己未일, 야자시 戊午일', () => {
    const instant = instantOf({ year: 2000, month: 1, day: 2, hour: 0, minute: 10 });
    expect(pillarsText(instant, seoul, longitude).slice(-5)).toBe('己未 甲子');
    expect(pillarsText(instant, seoul, { ...longitude, jasiRule: 'yaJasi' }).slice(-5)).toBe(
      '戊午 甲子',
    );
  });

  it('서울 표준시 01:20 → 진태양시 00:48이라 아직 子시', () => {
    const instant = instantOf({ year: 2000, month: 1, day: 2, hour: 1, minute: 20 });
    expect(pillarsText(instant, seoul, longitude).slice(-5)).toBe('己未 甲子');
    expect(pillarsText(instant, seoul, JEONG).slice(-5)).toBe('己未 乙丑');
  });
});

describe('4주 전체', () => {
  it('2000-01-01 12:00(표준시): 소한(1-06) 전이라 己卯년 丙子월 戊午일 戊午시', () => {
    const instant = instantOf({ year: 2000, month: 1, day: 1, hour: 12, minute: 0 });
    expect(pillarsText(instant, 135, JEONG)).toBe('己卯 丙子 戊午 戊午');
  });

  it('1988-07-01 10:00(서머타임, 표준시 09:00): 戊辰년 戊午월, 시주는 서머타임을 뺀 巳시', () => {
    const instant = instantOf({ year: 1988, month: 7, day: 1, hour: 10, minute: 0 });
    const { pillars } = fourPillarsOf(instant, 135, JEONG);
    expect(formatGanji(pillars.year)).toBe('戊辰');
    expect(formatGanji(pillars.month)).toBe('戊午');
    expect(pillars.hour.branch).toBe('巳');
  });
});
