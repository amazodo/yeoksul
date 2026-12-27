/**
 * 테스트·측정용 표본 맥락 (T8.8): 날짜·시각(모름 포함)·성별을 고르게 섞은 출생 입력으로 결과 화면과 같은
 * 상담 맥락(chatContextOf)을 만든다. 서버 요청 검사가 실제 화면 맥락을 모두 받는지 보는 데 쓴다.
 * 화면 코드는 이 파일을 들여오지 않는다.
 */
import { analyzeChart, calculateSaju, type BirthInput, type UtcInstant } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';

import type { ChatContext } from '../contract';
import { chatContextOf } from '../context';

/** 표본 수 */
const SAMPLE_COUNT = 120;
/** 첫 해와 해 범위 (1940~2009년생) */
const FIRST_YEAR = 1940;
const YEAR_SPAN = 70;
/** 달·날·시 범위 */
const MONTHS = 12;
const DAYS = 28;
const HOURS = 24;
const MINUTES = 60;
/** 섞기 걸음 (서로소라 고르게 돈다) */
const STEP = { year: 7, month: 5, day: 11, hour: 7, minute: 13 } as const;
/** 몇 번째마다 시각 모름 */
const UNKNOWN_HOUR_EVERY = 5;
/** 서울 종로구 */
const PLACE = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;
/** 2026-12-27 12:00 KST */
export const SAMPLE_NOW: UtcInstant = { epochMilliseconds: Date.parse('2026-12-27T03:00:00Z') };
/** 성별을 번갈아 */
const SEXES = ['female', 'male'] as const;

/** i번째 표본 입력 */
export function sampleInput(index: number): BirthInput {
  const known = index % UNKNOWN_HOUR_EVERY !== 0;
  return {
    date: {
      calendar: 'solar',
      year: FIRST_YEAR + ((index * STEP.year) % YEAR_SPAN),
      month: 1 + ((index * STEP.month) % MONTHS),
      day: 1 + ((index * STEP.day) % DAYS),
    },
    time: known
      ? { known: true, hour: (index * STEP.hour) % HOURS, minute: (index * STEP.minute) % MINUTES }
      : { known: false },
    sex: SEXES[index % SEXES.length] ?? 'female',
    place: PLACE,
  };
}

/** 입력 하나의 상담 맥락 (고른 해가 없으면 지금 해) */
export function sampleContextOf(input: BirthInput, year?: number): ChatContext {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error('표본 계산 실패');
  const { result } = outcome;
  const variants = getSchoolProfile(result.options.profileId).tableVariants;
  const analysis = analyzeChart(result.pillars, variants);
  const source = { input, result, analysis, now: SAMPLE_NOW };
  return chatContextOf(year === undefined ? source : { ...source, year });
}

/** 표본 맥락 전부 */
export function sampleContexts(): ChatContext[] {
  return Array.from({ length: SAMPLE_COUNT }, (_, index) => sampleContextOf(sampleInput(index)));
}
