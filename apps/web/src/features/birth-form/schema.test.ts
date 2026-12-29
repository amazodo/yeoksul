import { describe, expect, it } from 'vitest';

import { EMPTY_BIRTH_FORM_VALUES, formValuesOf, type BirthFormValues } from './form-values';
import { BIRTH_FORM_MESSAGES as M, birthFormIssues, birthFormSchema } from './schema';

/** 서울특별시 종로구 행정구역코드 */
const JONGNO_CODE = '1111000000';

/** 모두 바르게 채운 폼 값 */
const VALID: BirthFormValues = {
  ...EMPTY_BIRTH_FORM_VALUES,
  year: '1990',
  month: '5',
  day: '15',
  hour: '14',
  minute: '30',
  sex: 'female',
  placeCode: JONGNO_CODE,
};

/** 오류를 '칸: 메시지' 목록으로 */
function issueList(values: BirthFormValues): string[] {
  return birthFormIssues(values).map((issue) => `${issue.path}: ${issue.message}`);
}

describe('칸별 확인 (FR-IN-01~04)', () => {
  it('빈 폼: 연·월·일·시·성별·출생지를 칸 순서대로 알린다 (분은 비워도 0분)', () => {
    expect(issueList(EMPTY_BIRTH_FORM_VALUES)).toEqual([
      `year: ${M.yearRequired}`,
      `month: ${M.monthRequired}`,
      `day: ${M.dayRequired}`,
      `hour: ${M.hourRequired}`,
      `sex: ${M.sexRequired}`,
      `placeCode: ${M.placeRequired}`,
    ]);
  });

  it('형식이 틀린 칸', () => {
    expect(issueList({ ...VALID, year: '90', month: '13', day: '0' })).toEqual([
      `year: ${M.yearInvalid}`,
      `month: ${M.monthInvalid}`,
      `day: ${M.dayInvalid}`,
    ]);
    expect(issueList({ ...VALID, hour: '24', minute: '60' })).toEqual([
      `hour: ${M.hourInvalid}`,
      `minute: ${M.minuteInvalid}`,
    ]);
    expect(issueList({ ...VALID, hour: '오후3' })).toEqual([`hour: ${M.hourInvalid}`]);
  });

  it("시각 '모름'이면 시·분을 보지 않는다 (FR-IN-02)", () => {
    expect(issueList({ ...VALID, timeUnknown: true, hour: '99', minute: 'x' })).toEqual([]);
  });

  it('목록에 없는 출생지 코드는 고르지 않은 것으로 본다', () => {
    expect(issueList({ ...VALID, placeCode: '9999999999' })).toEqual([
      `placeCode: ${M.placeRequired}`,
    ]);
  });
});

describe('없는 날짜·지원 범위 밖은 이유를 설명 (FR-IN-06)', () => {
  it.each([
    [
      '양력 평년 2월 29일',
      { year: '2001', month: '2', day: '29' },
      'day: 양력 2001년 2월은 28일까지 있습니다.',
    ],
    [
      '양력 4월 31일',
      { year: '1990', month: '4', day: '31' },
      'day: 양력 1990년 4월은 30일까지 있습니다.',
    ],
    [
      '음력 작은달 30일',
      { calendar: 'lunar', year: '2024', month: '1', day: '30' },
      'day: 음력 2024년 1월은 작은달이라 29일까지 있습니다.',
    ],
    [
      '음력 큰달 31일',
      { calendar: 'lunar', year: '2024', month: '2', day: '31' },
      'day: 음력 2024년 2월은 큰달이라 30일까지 있습니다.',
    ],
    [
      '윤달이 없는 해의 윤달',
      { calendar: 'lunar', isLeapMonth: true, year: '2000', month: '3', day: '1' },
      'isLeapMonth: 음력 2000년에는 윤달이 없습니다. 윤달 표시를 끄세요.',
    ],
    [
      '다른 달이 윤달인 해',
      { calendar: 'lunar', isLeapMonth: true, year: '2001', month: '3', day: '1' },
      'isLeapMonth: 음력 2001년의 윤달은 윤4월입니다. 윤3월은 없습니다.',
    ],
    [
      '표준시 도입 전',
      { year: '1908', month: '3', day: '31' },
      'year: 1908년 4월 1일부터 2050년 12월 31일까지 태어난 경우만 계산할 수 있습니다. 첫날은 한국 표준시가 처음 시행된 날입니다.',
    ],
  ] as const)('%s', (_, change, expected) => {
    expect(issueList({ ...VALID, ...change })).toEqual([expected]);
  });

  it('지원 범위 양 끝 날은 통과', () => {
    expect(issueList({ ...VALID, year: '1908', month: '4', day: '1' })).toEqual([]);
    expect(issueList({ ...VALID, year: '2050', month: '12', day: '31' })).toEqual([]);
  });

  it('있는 윤달은 통과 (음력 2023년 윤2월 29일)', () => {
    const leap = {
      calendar: 'lunar',
      isLeapMonth: true,
      year: '2023',
      month: '2',
      day: '29',
    } as const;
    expect(issueList({ ...VALID, ...leap })).toEqual([]);
  });
});

describe('사주 계산 입력으로 바꾸기', () => {
  it('통과한 값은 BirthInput과 출생지 코드로, 빈 분은 0분', () => {
    const parsed = birthFormSchema.safeParse({ ...VALID, minute: '' });
    expect(parsed.success ? parsed.data : parsed.error.issues).toEqual({
      input: {
        date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
        time: { known: true, hour: 14, minute: 0 },
        sex: 'female',
        place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
      },
      placeCode: JONGNO_CODE,
    });
  });

  it('통과하지 못하면 칸별 메시지를 돌려준다', () => {
    const parsed = birthFormSchema.safeParse({ ...VALID, sex: '' });
    expect(parsed.success ? [] : parsed.error.issues.map((issue) => issue.path)).toEqual([['sex']]);
  });

  it('결과 화면에서 돌아올 때: 입력 → 폼 값 → 입력이 그대로', () => {
    const values: BirthFormValues = {
      ...VALID,
      calendar: 'lunar',
      isLeapMonth: true,
      year: '2023',
      month: '2',
      day: '1',
      timeUnknown: true,
      hour: '',
      minute: '',
    };
    const parsed = birthFormSchema.parse(values);
    expect(formValuesOf(parsed.input, parsed.placeCode)).toEqual(values);
  });
});

describe('새벽·아침처럼 때만 앎 (FR-IN-09, T18.9)', () => {
  it("'모름'에서 때를 고르면 계산 입력에 붙고, 고치기로 돌아오면 그대로다", () => {
    const values: BirthFormValues = {
      ...VALID,
      timeUnknown: true,
      timePeriod: 'dawn',
      hour: '',
      minute: '',
    };
    const parsed = birthFormSchema.parse(values);
    expect(parsed.input.time).toEqual({ known: false, period: 'dawn' });
    expect(formValuesOf(parsed.input, parsed.placeCode)).toEqual(values);
  });

  it('시각을 넣었으면 앞서 고른 때는 무시한다', () => {
    const { input } = birthFormSchema.parse({ ...VALID, timePeriod: 'dawn' });
    expect(input.time).toEqual({ known: true, hour: 14, minute: 30 });
  });
});

describe("출생 시각 '대략' (T2.5)", () => {
  it('대략을 고르면 계산 입력에 approximate가 붙고, 고치기로 돌아오면 그대로다', () => {
    const values: BirthFormValues = { ...VALID, timeApproximate: true };
    const parsed = birthFormSchema.parse(values);
    expect(parsed.input.time).toEqual({ known: true, hour: 14, minute: 30, approximate: true });
    expect(formValuesOf(parsed.input, parsed.placeCode)).toEqual(values);
  });

  it('고르지 않으면 approximate가 없다', () => {
    expect(birthFormSchema.parse(VALID).input.time).toEqual({ known: true, hour: 14, minute: 30 });
  });

  it("'모름'을 함께 고르면 대략은 무시한다", () => {
    const values: BirthFormValues = { ...VALID, timeUnknown: true, timeApproximate: true };
    expect(birthFormSchema.parse(values).input.time).toEqual({ known: false });
  });
});
