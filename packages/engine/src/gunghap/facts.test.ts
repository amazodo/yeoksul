import { getSchoolProfile, type GunghapFacts } from '@yeoksul/knowledge';
import { listGunghapCards } from '@yeoksul/knowledge/gunghap';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { analyzeChart } from '../chart/analyze';
import { chartFacts } from '../chart/facts';
import { profileJudgmentOf } from '../chart/profile-comparison';
import { matchRuleCards } from '../chart/rule-match';
import { ganjiAt, SEXAGENARY_CYCLE_LENGTH } from '../ganji/sexagenary';
import type { Sex } from '../types/input';
import { compareGunghap, type GunghapPerson } from './compare';
import { gunghapFacts, matchGunghapCards, spouseStarSexOf } from './facts';

const CARDS = listGunghapCards();

/** 번호로 정한 사주: 일주가 60갑자를 차례로 돈다 */
function personAt(index: number): GunghapPerson {
  const at = (step: number, offset: number) =>
    ganjiAt((index * step + offset) % SEXAGENARY_CYCLE_LENGTH);
  const pillars = { year: at(7, 3), month: at(11, 14), day: at(1, 0), hour: at(13, 25) };
  return { pillars, eokbu: profileJudgmentOf(pillars, getSchoolProfile()).yongsin.eokbu };
}

const PEOPLE = Array.from({ length: SEXAGENARY_CYCLE_LENGTH }, (_, index) => personAt(index));

/** 60 × 60쌍의 사실과 맞은 카드 ID */
const PAIRS = PEOPLE.flatMap((mine) =>
  PEOPLE.map((partner) => {
    const facts = gunghapFacts(compareGunghap(mine, partner));
    const back = gunghapFacts(compareGunghap(partner, mine));
    const idsOf = (values: GunghapFacts) => matchGunghapCards(CARDS, values).map((card) => card.id);
    return { ids: idsOf(facts), backIds: idsOf(back) };
  }),
);

/** 이 머리말로 시작하는 카드 ID마다 맞은 쌍의 수 */
function countsOf(prefix: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const id of PAIRS.flatMap(({ ids }) => ids.filter((item) => item.startsWith(prefix)))) {
    counts[id.slice(prefix.length)] = (counts[id.slice(prefix.length)] ?? 0) + 1;
  }
  return counts;
}

/** 나와 상대를 바꾼 카드 ID */
function swappedId(id: string): string {
  if (id.endsWith('-mine')) return id.replace(/-mine$/, '-partner');
  return id.replace(/-partner$/, '-mine');
}

describe('궁합 카드 고르기 (일주 60 × 60쌍)', () => {
  it('어느 쌍이든 카드가 한 장 이상 나온다', () => {
    expect(PAIRS.filter(({ ids }) => ids.length === 0)).toEqual([]);
  });

  it('일지 카드는 한 쌍에 많아야 한 장이고, 수가 손으로 센 것과 같다', () => {
    const overlapped = PAIRS.filter(
      ({ ids }) => ids.filter((id) => id.startsWith('gunghap-day-branch-')).length > 1,
    );
    expect(overlapped).toEqual([]);
    // 지지 144쌍 가운데 육합 10·육합이면서 형 2·반합 24·충 12·형 8·자형 4·같음 8, 지지 한 쌍은 일주 25쌍
    expect(countsOf('gunghap-day-branch-')).toEqual({
      'six-combination': 250,
      'combination-punishment': 50,
      'half-combination': 600,
      clash: 300,
      punishment: 200,
      'same-punishment': 100,
      same: 200,
    });
  });

  it('일간 카드 수가 손으로 센 것과 같다', () => {
    // 천간 100쌍 가운데 합 10·충 8·같음 10, 천간 한 쌍은 일주 36쌍
    expect(countsOf('gunghap-day-stem-')).toEqual({ combination: 360, clash: 288, same: 360 });
  });

  it('두 사람을 바꾸면 나와 상대 카드만 서로 바뀐다', () => {
    for (const { ids, backIds } of PAIRS) {
      expect([...backIds].sort()).toEqual(ids.map(swappedId).sort());
    }
  });
});

describe('gunghapFacts', () => {
  const base = compareGunghap(personAt(0), personAt(1));

  it('많은 오행이 여럿이면 가장 좋은 등급을 쓰고, 용신이 없으면 unread다', () => {
    const abundant = [
      { element: 'wood', count: 3, grade: 'none' },
      { element: 'water', count: 3, grade: 'supports' },
    ] as const;
    const facts = gunghapFacts({
      ...base,
      forFirst: {
        ...base.forFirst,
        neededElement: { needed: 'wood', provisional: false, abundant },
      },
      forSecond: { ...base.forSecond, neededElement: null },
    });
    expect([facts['pair.needed.mine'], facts['pair.needed.partner']]).toEqual([
      'supports',
      'unread',
    ]);
  });

  it('없는 오행은 용신이거나 용신을 낳을 때만 needed다', () => {
    const filled = (grade: 'supports' | 'assists' | 'none' | null) =>
      gunghapFacts({
        ...base,
        forFirst: {
          ...base.forFirst,
          filledElements: [{ element: 'fire', count: 2, hiddenInMine: false, grade }],
        },
      })['pair.filled.mine'];
    expect(filled('supports')).toBe('needed');
    expect([filled('assists'), filled('none'), filled(null)]).toEqual([
      'different',
      'different',
      'different',
    ]);
  });
});

describe('배우자 별 (FR-GH-05)', () => {
  /** 이 성별로 읽은 배우자 별 카드 수 */
  const starCards = (sex: Sex | null) =>
    PEOPLE.flatMap(({ pillars }) => {
      const { strength, yongsin, gyeokguk } = profileJudgmentOf(pillars, getSchoolProfile());
      const facts = chartFacts(pillars, analyzeChart(pillars), strength, yongsin, gyeokguk, sex);
      return matchRuleCards(listRuleCards(), facts);
    }).filter((card) => card.then.tags.includes('spouse-star')).length;

  it('성별이 같거나 모르면 배우자 별 카드가 나오지 않고, 다르면 나온다', () => {
    expect(spouseStarSexOf('male', 'female')).toBe('male');
    expect(spouseStarSexOf('female', 'male')).toBe('female');
    expect(starCards(spouseStarSexOf('male', 'female'))).toBeGreaterThan(0);
    for (const [mine, partner] of [
      ['male', 'male'],
      ['female', 'female'],
      ['male', null],
      [null, 'female'],
    ] as const) {
      expect(spouseStarSexOf(mine, partner)).toBeNull();
    }
    expect(starCards(null)).toBe(0);
  });
});
