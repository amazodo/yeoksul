/** 넣은 시각 되짚기와 새벽·아침 같은 때 (FR-IN-09·10, T18.9) */
import { DAY_PERIODS } from '@yeoksul/engine';
import { describe, expect, it } from 'vitest';

import { DAY_PERIOD_CHOICES, dayPeriodNote, unknownTimeBasis } from './day-periods';
import { timeEchoOf } from './time-echo';

/** 되짚은 말과 바꾸는 단추, 바꾼 시 */
function echo(hour: string, minute: string) {
  const found = timeEchoOf(hour, minute);
  return found === null ? null : [found.text, found.swapLabel, found.swapHour];
}

describe('넣은 시각 되짚기', () => {
  it('오후 3시를 3으로 넣으면 오전 3시라고 알리고, 오후로 바꾸게 한다', () => {
    expect(echo('3', '')).toEqual(['오전 3시로 봐요.', '오후로 바꾸기', '15']);
    expect(echo('03', '20')).toEqual(['오전 3시 20분으로 봐요.', '오후로 바꾸기', '15']);
    expect(echo('15', '00')).toEqual(['오후 3시로 봐요.', '오전으로 바꾸기', '3']);
  });

  it('열두 시는 낮과 밤을 바꾼다', () => {
    expect(echo('12', '5')).toEqual(['낮 12시 5분으로 봐요.', '밤 12시로 바꾸기', '0']);
    expect(echo('0', '')).toEqual(['밤 12시(0시)로 봐요.', '낮 12시로 바꾸기', '12']);
    expect(echo('0', '30')).toEqual(['밤 12시 30분(0시 30분)으로 봐요.', '낮 12시로 바꾸기', '12']);
  });

  it('비었거나 읽을 수 없으면 되짚지 않는다 (오류 문장이 맡는다)', () => {
    for (const [hour, minute] of [
      ['', ''],
      ['', '30'],
      ['24', '0'],
      ['오후3', ''],
      ['3', '60'],
    ] as const) {
      expect(echo(hour, minute)).toBeNull();
    }
  });
});

describe('새벽·아침 같은 때', () => {
  it('다섯 가지와 몰라요를 고르고, 몇 시부터 몇 시로 보는지 알린다', () => {
    expect(DAY_PERIOD_CHOICES.map((choice) => choice.label)).toEqual([
      '새벽',
      '아침',
      '낮',
      '저녁',
      '밤',
      '몰라요',
    ]);
    expect(DAY_PERIODS.map((period) => dayPeriodNote(period).split('로 보고')[0])).toEqual([
      '밤 12시부터 오전 6시 사이',
      '오전 6시부터 오전 10시 사이',
      '오전 10시부터 오후 5시 사이',
      '오후 5시부터 오후 8시 사이',
      '오후 8시부터 밤 12시 사이',
    ]);
    expect(dayPeriodNote('')).toContain('골라 주세요');
    expect([unknownTimeBasis(null), unknownTimeBasis('dawn')]).toEqual([
      '그날 정오',
      '그날 오전 3시',
    ]);
  });
});
