/** 방향 고르기 화면의 재료 (T19.1, FR-QM-01~06) */
import { epochDayOf } from '@yeoksul/engine';
import { HOUSE_DIRECTIONS, QIMEN_PURPOSES } from '@yeoksul/knowledge';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { slotNumberOf, SLOT_BRANCHES, waysNowOf, type WaysNow } from './ways-now';
import { isGoodWay, waySummaryOf } from './ways-reading';
import {
  dayLabelOf,
  FIRST_WAYS_FORM,
  TARGET_CHOICES,
  TARGET_HINT,
  WAYS_CAUTION,
  waysViewOf,
  type WaysForm,
  type WaysView,
} from './ways-view';

const TODAY = epochDayOf({ year: 2026, month: 12, day: 30 });

/** 한국 시각의 지금 */
function nowAt(clock: string): WaysNow {
  return waysNowOf(slotNumberOf(Date.parse(`2026-12-30T${clock}:00+09:00`)));
}

function viewOf(change: Partial<WaysForm>, clock = '10:00'): WaysView {
  return waysViewOf({ ...FIRST_WAYS_FORM, ...change }, nowAt(clock));
}

/** 할 일 일곱, 가는 쪽 아홉, 서른 날의 화면 */
const VIEWS = QIMEN_PURPOSES.flatMap((purpose) =>
  TARGET_CHOICES.flatMap(({ value: target }) =>
    Array.from({ length: 30 }, (_, offset) => ({
      form: { ...FIRST_WAYS_FORM, purpose, target, offset },
      view: viewOf({ purpose, target, offset }, '05:40'),
    })),
  ),
);

describe('지금의 때', () => {
  it('두 시간씩 묶고 30분에 바뀐다', () => {
    expect(nowAt('09:29')).toEqual({ dayNumber: TODAY, branch: '辰', isAwake: true });
    expect(nowAt('09:30')).toEqual({ dayNumber: TODAY, branch: '巳', isAwake: true });
    expect(nowAt('23:29')).toEqual({ dayNumber: TODAY, branch: '亥', isAwake: true });
  });

  it('밤중에는 날이 밝은 뒤의 첫 때를 보인다', () => {
    expect(nowAt('23:30')).toEqual({ dayNumber: TODAY + 1, branch: '卯', isAwake: false });
    expect(nowAt('05:29')).toEqual({ dayNumber: TODAY, branch: '卯', isAwake: false });
    expect(viewOf({}, '02:00').slots.some(({ isNow }) => isNow)).toBe(false);
  });
});

describe('방향 고르기 화면', () => {
  it('오늘은 지난 때를 빼고 지금을 먼저 보인다', () => {
    const view = viewOf({});
    expect([view.dayLabel, view.dayName]).toEqual(['12월 30일 (수)', '오늘']);
    expect(view.slots.map(({ branch }) => branch)).toEqual(SLOT_BRANCHES.slice(2));
    expect(view.slot).toMatchObject({ branch: '巳', isNow: true, start: '오전 9시 30분' });
    expect(viewOf({}, '22:00').slots).toHaveLength(1);
  });

  it('다른 날은 아홉 때를 모두 보이고 가장 좋은 때를 먼저 고른다', () => {
    const view = viewOf({ offset: 1 });
    expect([view.dayLabel, view.dayName]).toEqual(['12월 31일 (목)', '내일']);
    expect(view.slots).toHaveLength(9);
    const top = Math.max(...view.slots.map(({ result }) => result.score));
    expect(view.slot.result.score).toBe(top);
    expect(dayLabelOf(TODAY + 5)).toBe('1월 4일 (월)');
    expect(viewOf({ offset: 5 }).dayName).toBeNull();
  });

  it('고른 때가 지나면 지금으로 돌아온다', () => {
    expect(viewOf({ branch: '卯' }).slot.branch).toBe('巳');
    expect(viewOf({ branch: '酉' }).slot.branch).toBe('酉');
  });

  it('판은 가운데를 비운 여덟 쪽이고, 나머지 일곱 쪽은 좋은 차례다', () => {
    for (const { view } of VIEWS) {
      expect(view.plate).toHaveLength(9);
      expect(view.plate[4]).toBeNull();
      expect(view.plate.filter((cell) => cell?.isMain === true)).toHaveLength(1);
      expect(view.others).toHaveLength(7);
      const scores = view.others.map(({ result }) => result.score);
      expect(scores).toEqual([...scores].sort((a, b) => b - a));
    }
  });

  it('가려는 쪽을 고르면 그쪽을 풀이하고, 아니면 가장 좋은 쪽을 풀이한다', () => {
    for (const { form, view } of VIEWS) {
      if (form.target === 'unknown') {
        expect(view.main.result.score).toBeGreaterThanOrEqual(view.others[0]?.result.score ?? 0);
      } else {
        expect(view.main.direction).toBe(form.target);
        expect(view.headline.startsWith('가려는 ')).toBe(true);
      }
    }
  });

  it('가려는 쪽이 아쉬울 때만 돌아가는 길을 말하고, 돌아가는 길은 좋은 쪽이다', () => {
    const detours = HOUSE_DIRECTIONS.flatMap((target) =>
      SLOT_BRANCHES.map((branch) => viewOf({ target, branch, offset: 3 })),
    );
    let told = 0;
    for (const { main, tips, others } of detours) {
      const detour = tips.find(({ label }) => label === '가는 길')?.text;
      if (isGoodWay(main.result)) expect(detour).toBeUndefined();
      if (detour === undefined) continue;
      told += 1;
      const way = others.find(({ name }) => detour.startsWith(`문을 나서면 ${name}으로`));
      expect(way !== undefined && isGoodWay(way.result), detour).toBe(true);
    }
    expect(told).toBeGreaterThan(30);
  });

  it('좋지 않은 쪽의 짧은 풀이에는 좋은 점을 섞지 않는다', () => {
    for (const { view } of VIEWS) {
      for (const way of view.others.filter(({ result }) => !isGoodWay(result))) {
        for (const good of way.goods) expect(waySummaryOf(way)).not.toContain(good);
      }
    }
  });

  it('가장 좋은 때라는 말과 시간표의 표시가 같다', () => {
    for (const { view } of VIEWS) {
      const best = view.slots.find(({ isBest }) => isBest);
      if (best === undefined) expect(view.dayBest).toContain('어느 때나 비슷해요');
      else if (best.branch === view.slot.branch) expect(view.dayBest).toContain('지금 고른 때');
      else expect(view.dayBest).toContain(best.range);
    }
  });

  it('같은 풀이 안에 같은 문장이 두 번 나오지 않고, 표현 규칙을 지키며 어려운 말이 없다', () => {
    const texts = new Set<string>([WAYS_CAUTION, TARGET_HINT]);
    for (const { view } of VIEWS) {
      const { main, hourNotes } = view;
      const tips = view.tips.map(({ text }) => text);
      const lines = [
        main.lead,
        ...main.goods,
        ...main.cares,
        ...hourNotes.map((note) => note.text),
      ];
      expect(new Set([...lines, ...tips]).size).toBe(lines.length + tips.length);
      for (const line of [view.headline, view.dayBest, ...lines, ...tips]) texts.add(line);
    }
    expect(texts.size).toBeGreaterThan(80);
    for (const text of texts) {
      expect(checkSentence(text), text).toEqual([]);
      expect(text).not.toMatch(/[\u4e00-\u9fff]|기문|둔갑|점수표|근거/u);
    }
  });
});
