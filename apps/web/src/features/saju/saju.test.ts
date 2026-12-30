import {
  calculateSaju,
  type BirthInput,
  type CalculationOptions,
  type CalculationResult,
} from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { boundaryText } from './boundary-messages';
import { withSubject } from './particles';
import { chartColumns, elementCounts } from './chart';
import { MAIN_FIRST_SOURCE_IDS, elementView, type ElementViewOptions } from './element-view';
import { formatDuration, localClockOf } from './time-format';
import { traceRows } from './trace-rows';

const SEOUL = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;

/** 양력 입력 */
function solar(date: string, time: string | null): BirthInput {
  const [year = 0, month = 0, day = 0] = date.split('-').map(Number);
  const [hour = 0, minute = 0] = (time ?? '').split(':').map(Number);
  return {
    date: { calendar: 'solar', year, month, day },
    time: time === null ? { known: false } : { known: true, hour, minute },
    sex: 'male',
    place: SEOUL,
  };
}

/** 계산 결과 (실패하면 테스트 실패) */
function calculate(input: BirthInput, options?: CalculationOptions): CalculationResult {
  const outcome = calculateSaju(input, options);
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

/** 경계 안내 문장 목록 */
function boundaryBodies(result: CalculationResult): string[] {
  const context = {
    hourKnown: result.hourKnown,
    timeApproximate: result.timeApproximate,
    placeReachMinutes: result.placeReachMinutes,
    jasiRule: result.options.jasiRule,
  };
  return result.boundaries.map((notice) => {
    const text = boundaryText(notice, context);
    return `${text.title}: ${text.body}`;
  });
}

describe('원국표 (FR-CHART-01)', () => {
  it('열은 시·일·월·연 순서, 칸마다 독음·음양·오행', () => {
    const result = calculate(solar('1990-05-15', '14:30'));
    const cells = chartColumns(result.pillars).map((column) =>
      [column.stem, column.branch]
        .map((glyph) =>
          glyph === null ? '-' : `${glyph.char}${glyph.korean} ${glyph.yinYang} ${glyph.element}`,
        )
        .join(' / ')
        .replace(/^/, `${column.label}: `),
    );
    expect(cells).toEqual([
      '시주: 癸계 yin water / 未미 yin earth',
      '일주: 庚경 yang metal / 辰진 yang earth',
      '월주: 辛신 yin metal / 巳사 yin fire',
      '연주: 庚경 yang metal / 午오 yang fire',
    ]);
  });

  it('오행 분포: 천간·지지 8글자 (지장간 제외)', () => {
    const counts = elementCounts(calculate(solar('1990-05-15', '14:30')).pillars);
    expect(counts.map((item) => `${item.label} ${String(item.count)}`)).toEqual([
      '목(木) 0',
      '화(火) 2',
      '토(土) 2',
      '금(金) 3',
      '수(水) 1',
    ]);
  });

  it('시각 모름: 시주 칸은 비우고 오행은 6글자', () => {
    const result = calculate(solar('2024-02-04', null));
    const [hour] = chartColumns(result.pillars);
    expect(hour).toMatchObject({ position: 'hour', stem: null, branch: null });
    const total = elementCounts(result.pillars).reduce((sum, item) => sum + item.count, 0);
    expect(total).toBe(6);
  });
});

describe('경계 출생 안내 문장 (FR-CAL-11)', () => {
  it('시각 모름 + 입춘 날: 정오 기준과 달라지는 시각', () => {
    expect(boundaryBodies(calculate(solar('2024-02-04', null)))).toMatchInlineSnapshot(`
      [
        "태어난 시각에 따라: 시계로 17:27 이후에 태어났다면 연주·월주가 달라집니다.",
        "태어난 시각에 따라: 시계로 23:32 이후에 태어났다면 연주·월주·일주가 달라집니다.",
      ]
    `);
  });

  it('두 번 있는 시각과 일진 경계 (1954-03-20 23:31)', () => {
    expect(boundaryBodies(calculate(solar('1954-03-20', '23:31')))).toMatchInlineSnapshot(`
      [
        "일진 경계: 일진이 바뀌는 시각(시계로 1954년 3월 20일 23:32)보다 1분 앞에 태어났습니다. 출생지 좌표와 시각 기록의 오차 범위 안이라 일주·시주가 달라질 수 있습니다.",
        "표준시 변경: 표준시가 바뀌던 때라 같은 시계 시각을 30분 다르게 볼 수 있습니다. 그렇게 보면 일주·시주가 달라집니다.",
      ]
    `);
  });

  it('야자시 옵션의 자시 규칙 안내', () => {
    const result = calculate(solar('2000-01-02', '00:10'), { jasiRule: 'yaJasi' });
    expect(boundaryBodies(result)).toMatchInlineSnapshot(`
      [
        "자시 규칙: 사주 시계로 23시~0시(자시 전반)에 태어나 자시 규칙에 따라 일주가 달라집니다. 이 결과는 야자시 기준입니다.",
      ]
    `);
  });

  it('주격 조사와 시간 차이 표기', () => {
    expect([withSubject('연주·월주'), withSubject('입춘(立春) 절입'), withSubject('ABC')]).toEqual([
      '연주·월주가',
      '입춘(立春) 절입이',
      'ABC가',
    ]);
    expect([0.4, 1.07, 59.6, 60, 327, 692.07].map(formatDuration)).toEqual([
      '1분 미만',
      '1분',
      '1시간',
      '1시간',
      '5시간 27분',
      '11시간 32분',
    ]);
  });

  it('그때 시계 시각: UTC+8:30 시기와 서머타임 시기', () => {
    // 1958-02-28 21:30Z + 8:30 = 3월 1일 06:00, 1988-07-01 00:00Z + 10:00(서머타임) = 10:00
    expect(localClockOf({ epochMilliseconds: Date.UTC(1958, 1, 28, 21, 30) })).toEqual({
      year: 1958,
      month: 3,
      day: 1,
      hour: 6,
      minute: 0,
    });
    expect(localClockOf({ epochMilliseconds: Date.UTC(1988, 6, 1, 0, 0) }).hour).toBe(10);
  });
});

describe('계산 과정 (FR-CAL-13)', () => {
  it('양력 기본: 9단계 중 음력 단계 없이 8단계', () => {
    const rows = traceRows(calculate(solar('1990-05-15', '14:30')).trace);
    expect(rows.map((row) => `${row.title} | ${row.value} | ${row.sources.join(',')}`))
      .toMatchInlineSnapshot(`
        [
          "입력 | 양력 1990년 5월 15일 14:30 · 동경 126.98° | ",
          "당시 표준시 | UTC+09:00 | DV-D24,DV-D07",
          "서머타임 | 적용 없음 | DV-D24,DV-D07",
          "세계시(UTC) | 1990-05-15 05:30 UTC | ",
          "진태양시 | 13:57 (동경 126.98°, −32.07분) | CM-P01,CM-P02,CM-P03",
          "적용 절기 | 입하(立夏) 절입 1990년 5월 6일 03:35 · 한국천문연구원 자료 · 사주 연도 1990 | DV-D02",
          "자시 규칙 | 정자시 · 일진 날짜 1990년 5월 15일 | CM-P02,CM-P04",
          "4주 | 연 庚午 · 월 辛巳 · 일 庚辰 · 시 癸未 | ",
        ]
      `);
  });

  it('음력 윤달·서머타임', () => {
    const input: BirthInput = {
      ...solar('1987-01-01', '08:10'),
      date: { calendar: 'lunar', year: 1987, month: 6, day: 15, isLeapMonth: true },
    };
    const rows = traceRows(calculate(input).trace);
    expect(rows.map((row) => `${row.title} | ${row.value}`)).toMatchInlineSnapshot(`
      [
        "입력 | 음력 1987년 윤6월 15일 08:10 · 동경 126.98°",
        "음력 → 양력 | 양력 1987년 8월 9일",
        "당시 표준시 | UTC+09:00",
        "서머타임 | 적용 — 1시간 빼서 07:10",
        "세계시(UTC) | 1987-08-08 22:10 UTC",
        "진태양시 | 06:37 (동경 126.98°, −32.07분)",
        "적용 절기 | 입추(立秋) 절입 1987년 8월 8일 11:29 · 한국천문연구원 자료 · 사주 연도 1987",
        "자시 규칙 | 정자시 · 일진 날짜 1987년 8월 9일",
        "4주 | 연 丁卯 · 월 戊申 · 일 庚寅 · 시 己卯",
      ]
    `);
  });

  it('진태양시 끔·두 번 있는 시각·야자시', () => {
    const off = traceRows(calculate(solar('1958-03-01', '06:00'), { trueSolarTime: 'off' }).trace);
    const repeated = traceRows(calculate(solar('1954-03-20', '23:31')).trace);
    const late = traceRows(calculate(solar('2000-01-02', '00:10'), { jasiRule: 'yaJasi' }).trace);
    const pick = (rows: typeof off, step: string) =>
      rows.find((row) => row.step === step)?.value ?? '';
    expect([pick(off, 'true-solar-time'), pick(repeated, 'standard-time'), pick(late, 'jasi')])
      .toMatchInlineSnapshot(`
      [
        "보정 안 함",
        "UTC+09:00 · 두 번 있는 시각",
        "야자시 · 일진 날짜 2000년 1월 1일 · 23시대 출생이라 일주는 그날",
      ]
    `);
  });
});

describe('오행 분포 지장간 포함 보기 (T2.4, FR-CHART-02)', () => {
  const pillars = calculate(solar('1990-05-15', '14:30')).pillars;
  const base: ElementViewOptions = {
    view: 'hidden',
    method: 'main-first',
    variant: 'modern-common',
  };
  const lines = (options: ElementViewOptions) =>
    elementView(pillars, options).bars.map((bar) => `${bar.label} ${bar.text}`);

  it('본기 위주(기본): 천간·지지 수 + 여기·중기 수 — 午(丙·己) 巳(戊·庚) 辰(乙·癸) 未(丁·乙)', () => {
    expect(lines(base)).toEqual([
      '목(木) 0 + 2',
      '화(火) 2 + 2',
      '토(土) 2 + 2',
      '금(金) 3 + 1',
      '수(水) 1 + 1',
    ]);
    const model = elementView(pillars, base);
    expect(model.caption).toBe('천간·지지 8글자 + 지장간 여기·중기 8개, 본기 위주');
    expect(model.total).toBe(16);
  });

  it('천간·지지 보기는 지금의 8글자 분포와 같다', () => {
    const model = elementView(pillars, { ...base, view: 'surface' });
    expect(model.bars.map((bar) => bar.main)).toEqual(elementCounts(pillars).map((c) => c.count));
    expect(model.caption).toBe('천간·지지 8글자 기준, 지장간 제외');
  });

  it('일수 비율(대안): 소수 한 자리, 합은 8', () => {
    expect(lines({ ...base, method: 'day-ratio' })).toEqual([
      '목(木) 0.4',
      '화(火) 1.5',
      '토(土) 1.8',
      '금(金) 3.2',
      '수(水) 1.1',
    ]);
    expect(elementView(pillars, { ...base, method: 'day-ratio' }).total).toBeCloseTo(8, 10);
  });

  it('기본 프로파일은 본기 위주이고, 화면에 쓰는 근거 ID가 프로파일 출처에 있다', () => {
    const profile = getSchoolProfile();
    expect(profile.settings.elementDistribution.hiddenStems).toBe('main-first');
    const ids = profile.sources.map((source) => source.id);
    for (const id of MAIN_FIRST_SOURCE_IDS) expect(ids).toContain(id);
  });
});

describe("출생 시각 '대략' 안내 (T2.5)", () => {
  // 서울 종로 15:40 → 진태양시 15:07:56, 申시 경계에서 7.93분 뒤 (기본 폭 3분 밖, 대략 폭 10분 안)
  const exact = solar('1990-05-15', '15:40');
  const approximate: BirthInput = {
    ...exact,
    time: { known: true, hour: 15, minute: 40, approximate: true },
  };

  it('정확한 시각이면 안내 없음, 대략이면 입력이 대략이라 시주가 달라질 수 있다고 알린다', () => {
    expect(boundaryBodies(calculate(exact))).toEqual([]);
    expect(boundaryBodies(calculate(approximate))).toMatchInlineSnapshot(`
      [
        "시진 경계: 시진이 바뀌는 시각(시계로 1990년 5월 15일 15:32)보다 8분 뒤에 태어났습니다. 입력한 시각이 대략(±10분)이라 시주가 달라질 수 있습니다.",
      ]
    `);
  });

  it('계산 과정 입력 단계에 (대략 ±10분)', () => {
    const [input] = traceRows(calculate(approximate).trace);
    expect(input?.value).toBe('양력 1990년 5월 15일 15:40 (대략 ±10분) · 동경 126.98°');
  });
});
