/**
 * 날 고르기 엔진 (T13.2·T13.3): 원문 목록과의 대조, 엔진의 합·충·형·해 표와의 대조, 절이 드는 날, 손 없는 날, 문장.
 */
import { BRANCHES, DAY_ACTIVITIES, DAY_NOTES, type Branch, type DayStar } from '@yeoksul/knowledge';
import { getDaypickRows, listDaypickCards } from '@yeoksul/knowledge/daypick';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { nextJeolAfter } from '../calendar/solar-terms';
import { FORTUNE_GRADES } from '../fortune/score';
import { branchRelationsOf, halfCombinationOf } from '../ganji/relations';
import { sexagenaryCycle } from '../ganji/sexagenary';
import {
  calendarDayOf,
  hasDayStar,
  monthBranchOfDate,
  pickDay,
  pickDaysOfMonth,
  type DaypickTables,
} from './days';
import { explainDay } from './explain';
import { readDayItem, readDayNote } from './reading';
import { scoreDay } from './score';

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
const CARDS = listDaypickCards();
const CYCLE = sexagenaryCycle();
/** 寅월부터 丑월까지 */
const MONTHS: readonly Branch[] = [...BRANCHES.slice(2), ...BRANCHES.slice(0, 2)];
/** 『協紀辨方書』 卷四의 음양부장 목록 (정월부터 섣달까지) */
const BUJANG_LISTS = [
  '辛亥辛丑辛卯庚子庚寅己亥己丑己卯丁亥丁丑丁卯丙子丙寅',
  '庚戌庚子庚寅己亥己丑丁亥丁丑丙戌丙子丙寅乙亥乙丑',
  '己酉己亥己丑丁酉丁亥丁丑丙戌丙子乙酉乙亥乙丑甲戌甲子',
  '丁酉丁亥丙申丙戌丙子乙酉乙亥甲申甲戌甲子戊申戊戌戊子',
  '丙申丙戌乙未乙酉乙亥甲申甲戌戊申戊戌癸未癸酉癸亥',
  '乙未乙酉甲午甲申甲戌戊午戊申戊戌癸未癸酉壬午壬申壬戌',
  '乙巳乙未乙酉甲午甲申戊午戊申癸巳癸未癸酉壬午壬申',
  '甲辰甲午甲申戊辰戊午戊申癸巳癸未壬辰壬午壬申辛巳辛未',
  '戊辰戊午癸卯癸巳癸未壬辰壬午辛卯辛巳辛未庚辰庚午',
  '癸卯癸巳壬寅壬辰壬午辛卯辛巳庚寅庚辰庚午己卯己巳',
  '壬寅壬辰辛丑辛卯辛巳庚寅庚辰己丑己卯己巳丁丑丁卯丁巳',
  '辛丑辛卯庚子庚寅庚辰己丑己卯丁丑丁卯丙子丙寅丙辰',
];
/** 2030년 12월 1~18일의 황도·흑도 (DV-D81) */
const DATEDB_NAMES = [
  ...['청룡', '명당', '천형', '주작', '금궤', '대덕'],
  ...[
    '금궤',
    '대덕',
    '백호',
    '옥당',
    '천뢰',
    '현무',
    '사명',
    '구진',
    '청룡',
    '명당',
    '천형',
    '주작',
  ],
];
/** 여러 해: 등급이 고루 나오는지 볼 범위 */
const SAMPLE_YEARS = [2026, 2027, 2028];

/** 그달에 그 신살이 드는 간지 */
function daysOf(id: DayStar, month: Branch): string[] {
  const star = TABLES.stars.find((row) => row.id === id);
  if (star === undefined) throw new Error(id);
  return CYCLE.filter((ganji) => hasDayStar(star, month, ganji)).map(
    ({ stem, branch }) => `${stem}${branch}`,
  );
}

/** 그달에 그 신살이 드는 지지 */
function branchesOf(id: DayStar, month: Branch): Branch[] {
  const names = daysOf(id, month).join('');
  return BRANCHES.filter((branch) => names.includes(branch));
}

/** 표본 해의 모든 날 */
function sampleDays(activity: (typeof DAY_ACTIVITIES)[number]) {
  return SAMPLE_YEARS.flatMap((year) =>
    BRANCHES.flatMap((_, index) => pickDaysOfMonth({ year, month: index + 1 }, activity, TABLES)),
  );
}

describe('날의 신살 (T13.1·T13.2)', () => {
  it('음양부장이 원문의 열두 달 목록과 같다', () => {
    MONTHS.forEach((month, index) => {
      const listed = BUJANG_LISTS[index]?.match(/../gu) ?? [];
      expect(daysOf('bujang', month).sort(), month).toEqual([...listed].sort());
    });
  });

  it('월파·월형·월해·육합·삼합이 엔진의 지지 관계 표와 같다', () => {
    for (const month of MONTHS) {
      const related = (kind: string) =>
        BRANCHES.filter((day) => branchRelationsOf(month, day).some((item) => item.kind === kind));
      expect(branchesOf('wolpa', month), month).toEqual(related('clash'));
      expect(branchesOf('wolhae', month), month).toEqual(related('harm'));
      expect(branchesOf('yukhap', month), month).toEqual(related('six-combination'));
      expect(related('punishment'), month).toEqual(
        expect.arrayContaining(branchesOf('wolhyeong', month)),
      );
      const trio = BRANCHES.filter((day) => halfCombinationOf(month, day) !== undefined);
      expect(branchesOf('samhap', month), month).toEqual(trio);
    }
  });

  it('건제와 겹치는 신살: 월파는 파일, 소모는 집일이고 염대는 월염과 충한다', () => {
    for (const month of MONTHS) {
      const officerAt = (id: DayStar) => {
        const steps = BRANCHES.indexOf(branchesOf(id, month)[0] ?? '子') - BRANCHES.indexOf(month);
        return TABLES.officers.at(steps)?.id;
      };
      expect([officerAt('wolpa'), officerAt('somo')], month).toEqual(['pa', 'jip']);
      const [first = '子', second = '子'] = [
        ...branchesOf('wolyeom', month),
        ...branchesOf('yeomdae', month),
      ];
      expect(branchRelationsOf(first, second).some(({ kind }) => kind === 'clash')).toBe(true);
    }
  });
});

describe('황도와 흑도 (T13.5)', () => {
  it('2030년 12월의 이름이 자료(DV-D81)와 같다. 대설(7일)에 새 달로 넘어간다', () => {
    const names = Array.from(
      { length: 18 },
      (_, index) => calendarDayOf({ year: 2030, month: 12, day: index + 1 }, TABLES).god.korean,
    );
    expect(names).toEqual(DATEDB_NAMES);
  });
});

describe('달력 (T13.2)', () => {
  it('절이 드는 날은 하루 모두 새 달로 세어 건제 이름이 앞날과 같다', () => {
    let cursor = { epochMilliseconds: Date.UTC(2026, 0, 1) };
    for (const branch of BRANCHES) {
      const jeol = nextJeolAfter(cursor);
      cursor = jeol.instant;
      const korean = new Date(jeol.instant.epochMilliseconds + 9 * 3_600_000);
      const date = {
        year: korean.getUTCFullYear(),
        month: korean.getUTCMonth() + 1,
        day: korean.getUTCDate(),
      };
      const today = calendarDayOf(date, TABLES);
      const before = calendarDayOf({ ...date, day: date.day - 1 }, TABLES);
      expect(today.monthBranch, branch).toBe(jeol.term.monthBranch);
      expect(before.monthBranch).not.toBe(today.monthBranch);
      expect(today.officer.id).toBe(before.officer.id);
    }
  });

  it('손으로 센 하루: 2026-02-04 입춘 (수요일, 음력 12월 17일)', () => {
    const day = calendarDayOf({ year: 2026, month: 2, day: 4 }, TABLES);
    expect([day.weekday, day.lunar?.month, day.lunar?.day, day.sonless]).toEqual([
      3,
      12,
      17,
      false,
    ]);
    expect(monthBranchOfDate({ year: 2026, month: 2, day: 3 })).toBe('丑');
    expect(day.monthBranch).toBe('寅');
  });

  it('손 없는 날은 음력 9·10·19·20·29·30일뿐이다', () => {
    const days = sampleDays('moving').filter((day) => day.sonless);
    expect([...new Set(days.map((day) => day.lunar?.day))].sort()).toEqual([10, 19, 20, 29, 30, 9]);
  });
});

describe('할 일에 견주기 (T13.2·T13.3)', () => {
  it('모든 할 일에서 좋은 날부터 아주 나쁜 날까지 나오고, 좋은 날이 너무 많지 않다', () => {
    for (const activity of DAY_ACTIVITIES) {
      const grades = sampleDays(activity).map(
        (day) => scoreDay(day, activity, TABLES).result.grade,
      );
      const share = (names: readonly string[]) =>
        grades.filter((grade) => names.includes(grade)).length / grades.length;
      expect(new Set(grades), activity).toEqual(new Set(FORTUNE_GRADES));
      expect(share(['great', 'good']), activity).toBeGreaterThan(0.15);
      expect(share(['great', 'good']), activity).toBeLessThan(0.55);
    }
  });

  it('모든 날의 풀이에 제목과 두 문장 넘는 말이 있고, 금지 표현이 없다', () => {
    for (const activity of DAY_ACTIVITIES) {
      const texts = sampleDays(activity).map((day) => {
        const { score } = scoreDay(day, activity, TABLES).result;
        return explainDay(day, activity, score, TABLES);
      });
      for (const text of new Set(texts.map((item) => item.text))) {
        expect(text.split('. ').length, text).toBeGreaterThan(1);
        expect(checkSentence(text), text).toEqual([]);
      }
    }
  });

  it('꺼리는 까닭은 두 가지까지 모두 말하고, 더 있을 때만 몇 가지 더 있는지 센다 (T18.9)', () => {
    const cautionOf = (item: string) => TABLES.words.find((row) => row.item === item)?.caution;
    const told = DAY_ACTIVITIES.flatMap((activity) =>
      sampleDays(activity).map((day) => {
        const { score } = scoreDay(day, activity, TABLES).result;
        return { avoid: day.avoid, text: explainDay(day, activity, score, TABLES).text };
      }),
    ).filter(({ avoid }) => avoid.length > 1);
    expect(told.length).toBeGreaterThan(20);
    for (const { avoid, text } of told) {
      const cautions = avoid.map((item) => cautionOf(item) ?? '');
      expect(cautions.slice(0, 2).every((caution) => text.includes(caution))).toBe(true);
      expect(text.includes('이 밖에도 꺼리는 까닭이')).toBe(avoid.length > 2);
    }
  });

  it('손으로 셈한 하루: 2027-01-06 혼인은 천덕합·월덕합·삼합(+30), 흑도(-5), 손 없는 날(+5)이라 90점', () => {
    const date = { year: 2027, month: 1, day: 6 };
    const day = pickDay(calendarDayOf(date, TABLES), 'marriage', TABLES);
    expect([day.good, day.avoid]).toEqual([['cheondeokhap', 'woldeokhap', 'samhap'], []]);
    const { result, extras } = scoreDay(day, 'marriage', TABLES);
    expect(extras).toEqual(['dark', 'sonless']);
    expect(result).toEqual({ score: 90, grade: 'great' });
    const { headline, text } = explainDay(day, 'marriage', result.score, TABLES);
    expect(headline).toBe('하늘의 덕과 손잡은 날');
    expect(text).toMatch(/^좋은 까닭이 세 가지나 겹쳤어요\. .* 게다가 .*손 없는 날/u);
  });

  it('평일·수일·월파는 모든 할 일에서 꺼린다', () => {
    for (const activity of DAY_ACTIVITIES) {
      const row = TABLES.activities.find((item) => item.id === activity);
      expect(row?.avoid).toEqual(expect.arrayContaining(['pyeong', 'su', 'wolpa']));
      expect(row?.good.filter((item) => row.avoid.includes(item))).toEqual([]);
    }
  });

  it('표에 쓴 모든 까닭과 방법의 설명에 카드가 한 장씩 있고 남는 카드가 없다', () => {
    const items = new Set(TABLES.activities.flatMap(({ good, avoid }) => [...good, ...avoid]));
    const used = [
      ...[...items].map((item) => readDayItem(CARDS, item).cardId),
      ...DAY_NOTES.map((note) => readDayNote(CARDS, note).cardId),
    ];
    expect(new Set(used).size).toBe(used.length);
    expect(used.sort()).toEqual(CARDS.map((card) => card.id).sort());
  });

  it('같은 날도 할 일에 따라 점수가 다르다', () => {
    const scoresOf = (date: Parameters<typeof calendarDayOf>[0]) =>
      DAY_ACTIVITIES.map(
        (activity) =>
          scoreDay(pickDay(calendarDayOf(date, TABLES), activity, TABLES), activity, TABLES).result
            .score,
      );
    const differing = sampleDays('marriage').filter((day) => new Set(scoresOf(day.date)).size > 1);
    expect(differing.length).toBeGreaterThan(0);
  });
});
