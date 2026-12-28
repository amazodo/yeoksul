import type { FiveElement, NeededElementGrade } from '@yeoksul/knowledge';
import { listGunghapCards } from '@yeoksul/knowledge/gunghap';
import { describe, expect, it } from 'vitest';

import { branchRelationsOf } from '../ganji/relations';
import { GUNGHAP_BUNDLES, GUNGHAP_OVERVIEWS } from './bundles';
import type { GunghapComparison, GunghapSide } from './compare';
import { gunghapFacts, matchGunghapCards } from './facts';
import { randomComparisons } from './random-pairs.fixture';
import { readGunghap, type GunghapReading } from './reading';

const CARDS = listGunghapCards();
/** 같은 글자 辰끼리의 자형 */
const SELF_PUNISHMENT = branchRelationsOf('辰', '辰');
const BUNDLE_IDS = new Set(GUNGHAP_BUNDLES.map((bundle) => bundle.card));

/** 묶음마다 문장을 낸 카드 ID ('gunghap-'은 뺀다) */
function leadsOf(reading: GunghapReading): Record<string, string[]> {
  return Object.fromEntries(
    reading.sections.map(({ kind, points }) => [
      kind,
      points.map((point) => (point.cardIds[0] ?? '').replace('gunghap-', '')),
    ]),
  );
}

/** 풀이에 나온 카드 ID 전부 (묶인 카드 포함) */
function shownIds({ sections }: GunghapReading): string[] {
  return sections.flatMap(({ points }) => points.flatMap((point) => point.cardIds));
}

/** 풀이의 문장 전부 */
function textsOf({ sections }: GunghapReading): string[] {
  return sections.flatMap(({ points }) =>
    points.flatMap((point) => point.sentences.map((sentence) => sentence.text)),
  );
}

/** 이 비교에 맞은 카드 ID */
function matchedIds(comparison: GunghapComparison): string[] {
  return matchGunghapCards(CARDS, gunghapFacts(comparison)).map((card) => card.id);
}

describe.each([
  ['시각을 아는', true],
  ['시각을 모르는', false],
])('%s 무작위 4,000쌍', (_, hourKnown) => {
  const readings = randomComparisons(hourKnown).map(({ comparison, swapped }) => ({
    comparison,
    easy: readGunghap(CARDS, comparison, 'easy'),
    expert: readGunghap(CARDS, comparison, 'expert'),
    swapped: readGunghap(CARDS, swapped, 'easy'),
  }));

  it('쉬운 모드와 전문가 모드 모두 문장이 나온다 (완료 조건)', () => {
    const empty = readings.filter(
      ({ easy, expert }) => textsOf(easy).length === 0 || textsOf(expert).length === 0,
    );
    expect(empty).toEqual([]);
  });

  it('쉬운 모드는 두 방향의 같은 말도, 똑같은 문장도 되풀이하지 않는다', () => {
    for (const { easy } of readings) {
      const texts = textsOf(easy);
      expect(new Set(texts).size).toBe(texts.length);
      const leads = new Set(Object.values(leadsOf(easy)).flat());
      const twins = [...leads].filter(
        (id) => id.endsWith('-mine') && leads.has(id.replace(/-mine$/, '-partner')),
      );
      expect(twins).toEqual([]);
    }
  });

  it('쉬운 모드에서 맞은 카드는 보이거나, 묶이거나, 뺀 목록에 있다', () => {
    for (const { comparison, easy } of readings) {
      const told = new Set([...shownIds(easy), ...easy.omittedCardIds]);
      const lost = matchedIds(comparison).filter((id) => !told.has(id) && !BUNDLE_IDS.has(id));
      expect(lost).toEqual([]);
    }
  });

  it('전문가 모드는 묶음 카드만 빼고 맞은 카드를 모두 보인다', () => {
    for (const { comparison, expert } of readings) {
      const singles = matchedIds(comparison).filter((id) => !BUNDLE_IDS.has(id));
      expect(shownIds(expert).sort()).toEqual(singles.sort());
      expect(expert.omittedCardIds).toEqual([]);
    }
  });

  it('맞춰 갈 점은 언제나 해 볼 방법으로 끝나고, 다른 묶음에는 해 볼 방법이 없다', () => {
    for (const { easy } of readings) {
      for (const { kind, points } of easy.sections) {
        const ends = points.map((point) => point.sentences.at(-1)?.role);
        expect(ends.every((role) => role === (kind === 'adjust' ? 'remedy' : 'reading'))).toBe(
          true,
        );
      }
    }
  });

  it('맞춰 갈 점만 있으면 사이 전체를 말하는 문장이 맨 앞에 온다', () => {
    const adjustOnly = readings.filter(({ easy }) => {
      const leads = leadsOf(easy);
      return leads.fit === undefined && leads.adjust !== undefined;
    });
    expect(adjustOnly.length).toBeGreaterThan(0);
    for (const { easy } of adjustOnly) {
      expect(easy.sections.map((section) => section.kind)).toEqual(['note', 'adjust']);
      expect(leadsOf(easy).note?.[0]).toBe('adjust-only');
    }
    const others = readings.filter((reading) => !adjustOnly.includes(reading));
    expect(others.filter(({ easy }) => shownIds(easy).includes('gunghap-adjust-only'))).toEqual([]);
  });

  it('두 사람을 바꾸면 나와 상대만 바뀌고 묶음은 그대로다', () => {
    const swap = (id: string) =>
      id.endsWith('-mine') ? id.replace(/-mine$/, '-partner') : id.replace(/-partner$/, '-mine');
    for (const { easy, swapped } of readings) {
      expect(shownIds(swapped).sort()).toEqual(shownIds(easy).map(swap).sort());
      expect(swapped.sections.map((s) => s.kind)).toEqual(easy.sections.map((s) => s.kind));
    }
  });
});

/** 상대에게 많은 오행과 없는 오행으로 만든 한 방향 */
function side(
  offer: readonly [FiveElement, NeededElementGrade] | null,
  fills: readonly (readonly [FiveElement, NeededElementGrade])[] = [],
  provisional = false,
): GunghapSide {
  const abundant = offer === null ? [] : [{ element: offer[0], count: 3, grade: offer[1] }];
  return {
    neededElement: { needed: 'water', provisional, abundant },
    filledElements: fills.map(([element, grade]) => ({
      element,
      count: 2,
      hiddenInMine: false,
      grade,
    })),
    hourKnown: true,
  };
}

/** 일간·일지에 아무 관계도 없는 비교 */
function comparisonOf(forFirst: GunghapSide, forSecond: GunghapSide): GunghapComparison {
  return {
    dayStems: { same: false, relations: [] },
    dayBranches: { same: false, relations: [], nameOnly: [] },
    forFirst,
    forSecond,
  };
}

describe('쉬운 모드에서 묶는 말', () => {
  const none = side(null);

  it('서로 채우면 한 장으로 말하고, 방향마다 오행을 남긴다', () => {
    const { sections } = readGunghap(
      CARDS,
      comparisonOf(side(['water', 'fills']), side(['metal', 'supports'])),
      'easy',
    );
    expect(sections).toHaveLength(1);
    expect(sections[0]?.points).toHaveLength(1);
    expect(sections[0]?.points[0]).toMatchObject({
      cardIds: [
        'gunghap-needed-mutual',
        'gunghap-needed-fills-mine',
        'gunghap-needed-supports-partner',
      ],
      elements: { mine: ['water'], partner: ['metal'] },
    });
  });

  it('많은 기운과 없는 기운이 같은 오행이면 한 번만, 다른 오행이면 둘 다 말한다', () => {
    const read = (element: FiveElement, grade: NeededElementGrade) =>
      leadsOf(
        readGunghap(
          CARDS,
          comparisonOf(side(['water', 'fills'], [[element, grade]]), none),
          'easy',
        ),
      );
    expect(read('water', 'fills')).toEqual({ fit: ['needed-fills-mine'] });
    expect(read('metal', 'supports')).toEqual({
      fit: ['needed-fills-mine', 'filled-needed-mine'],
    });
  });

  it('한쪽의 없는 기운이 이미 묶였으면 남은 한쪽은 낱장으로 말한다', () => {
    const reading = readGunghap(
      CARDS,
      comparisonOf(
        side(['water', 'fills'], [['water', 'fills']]),
        side(null, [['metal', 'supports']]),
      ),
      'easy',
    );
    expect(leadsOf(reading)).toEqual({ fit: ['needed-fills-mine', 'filled-needed-partner'] });
  });

  it('없던 필요한 기운을 채워 주면 같은 사람의 뚜렷하지 않다는 말을 빼고, 다른 사람 것은 남긴다', () => {
    const reading = readGunghap(
      CARDS,
      comparisonOf(side(['fire', 'none'], [['water', 'fills']]), side(['earth', 'none'])),
      'easy',
    );
    expect(leadsOf(reading)).toEqual({
      fit: ['filled-needed-mine'],
      note: ['needed-none-partner'],
    });
    expect(reading.omittedCardIds).toEqual(['gunghap-needed-none-mine']);
  });

  it('두드러진 것이 없으면 뚜렷하지 않다는 말은 그 문장 하나로 한다', () => {
    const reading = readGunghap(
      CARDS,
      comparisonOf(side(['fire', 'none']), side(['earth', 'none'])),
      'easy',
    );
    expect(leadsOf(reading)).toEqual({ note: ['plain'] });
    expect(reading.sections[0]?.points[0]?.elements).toEqual({ mine: [], partner: [] });
  });

  it('일주가 같으면 한 장으로 말하고, 자형이면 일간과 일지를 따로 말한다', () => {
    const sameDay = (punishment: boolean): GunghapComparison => ({
      ...comparisonOf(none, none),
      dayStems: { same: true, relations: [] },
      dayBranches: {
        same: true,
        relations: punishment ? SELF_PUNISHMENT : [],
        nameOnly: [],
      },
    });
    expect(leadsOf(readGunghap(CARDS, sameDay(false), 'easy'))).toEqual({
      fit: ['day-pillar-same'],
    });
    expect(leadsOf(readGunghap(CARDS, sameDay(true), 'easy'))).toEqual({
      fit: ['day-stem-same'],
      adjust: ['day-branch-same-punishment'],
    });
  });

  it('경계 사주의 용신으로 잘 맞는 점을 말할 때만 가볍게 보라고 한다', () => {
    const read = (grade: NeededElementGrade) =>
      leadsOf(readGunghap(CARDS, comparisonOf(side(['water', grade], [], true), none), 'easy'));
    expect(read('fills')).toEqual({ fit: ['needed-fills-mine'], note: ['needed-tentative-mine'] });
    expect(read('none')).toEqual({ note: ['plain'] });
  });

  it('경계 사주가 나인지, 상대인지, 둘 다인지를 가려 말한다 (T10.7)', () => {
    const plainSide = side(['water', 'fills']);
    const borderline = side(['water', 'fills'], [], true);
    const noteOf = (mine: GunghapSide, partner: GunghapSide) =>
      leadsOf(readGunghap(CARDS, comparisonOf(mine, partner), 'easy')).note;
    expect(noteOf(plainSide, plainSide)).toBeUndefined();
    expect(noteOf(borderline, plainSide)).toEqual(['needed-tentative-mine']);
    expect(noteOf(plainSide, borderline)).toEqual(['needed-tentative-partner']);
    expect(noteOf(borderline, borderline)).toEqual(['needed-tentative-both']);
  });

  it("한 묶음에서 '옛 책은'은 처음 한 번만 쓴다", () => {
    const { sections } = readGunghap(
      CARDS,
      comparisonOf(side(['water', 'fills']), side(['fire', 'assists'])),
      'easy',
    );
    const leads = sections.flatMap(({ points }) =>
      points.flatMap((point) => point.sentences.map((s) => s.text)),
    );
    expect(leads.filter((text) => text.startsWith('옛 책은 '))).toHaveLength(1);
    expect(leads.filter((text) => text.startsWith('옛 풀이로는 '))).toHaveLength(1);
  });
});

describe('묶기 표', () => {
  it('표에 적은 카드가 모두 있고, 묶음 카드는 표에 하나씩만 있다', () => {
    const ids = new Set(CARDS.map((card) => card.id));
    const rows = [...GUNGHAP_OVERVIEWS, ...GUNGHAP_BUNDLES];
    expect(
      rows.flatMap(({ card, parts }) => [card, ...parts]).filter((id) => !ids.has(id)),
    ).toEqual([]);
    expect(new Set(rows.map((row) => row.card)).size).toBe(rows.length);
    const mutual = CARDS.filter((card) => card.id.endsWith('-mutual')).map((card) => card.id);
    expect(mutual.filter((id) => !BUNDLE_IDS.has(id))).toEqual([]);
  });
});
