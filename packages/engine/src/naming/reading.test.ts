/**
 * 이름과 사주 견주기 (T11.2)와 카드 고르기 (T11.3): 등급, 보류·경계 사주, 소리 차례, 카드 묶음마다 한 장.
 */
import { FIVE_ELEMENTS, SOUND_ELEMENT_VARIANTS, type FiveElement } from '@yeoksul/knowledge';
import { listNamingCards } from '@yeoksul/knowledge/naming';
import { describe, expect, it } from 'vitest';

import type { EokbuJudgment } from '../chart/special-structures';
import { compareName, harmoniousElements, soundOrdersFor, type NameOwner } from './compare';
import { nameFacts, readName } from './reading';
import { soundRelationOf } from './sounds';

const CARDS = listNamingCards();
/** 다섯 첫소리(목 화 토 금 수)로 만든 글자 */
const SYLLABLES = ['가', '나', '마', '사', '아'] as const;

/** 용신만 정한 사주 */
function owner(dayElement: FiveElement, needed: FiveElement | null, provisional = false) {
  const eokbu = (needed === null
    ? { status: 'undecided' }
    : {
        status: 'decided',
        provisional,
        roles: [{ role: 'yongsin', element: needed }],
      }) as unknown as EokbuJudgment;
  return { dayElement, eokbu } satisfies NameOwner;
}

/** 이름을 읽는다 */
function read(name: string, who: NameOwner, variant: 'haerye' | 'modern-naming' = 'haerye') {
  const comparison = compareName(name, who, variant);
  if (comparison === null) throw new Error(`읽지 못한 이름: ${name}`);
  const points = readName(CARDS, comparison, 'easy');
  return { facts: nameFacts(comparison), ids: points.map((point) => point.cardId), points };
}

describe('이름과 사주 견주기', () => {
  it('신약한 목 일간(용신 수): 수는 채움, 목은 거듦, 금은 수를 낳아도 반대 방향이라 아님', () => {
    const who = owner('wood', 'water');
    expect(compareName('아가사', who)?.grades).toEqual(['fills', 'assists', 'none']);
    // 요즘 배속이면 ㅇ이 토라 채우지 않고, ㅁ이 채운다
    expect(compareName('아마', who, 'modern-naming')?.grades).toEqual(['none', 'fills']);
  });

  it('신강한 목 일간(용신 화): 화는 채움, 목은 화를 낳아도 반대 방향이라 아님, 토·금은 거듦', () => {
    expect(compareName('나가마사', owner('wood', 'fire'))?.grades).toEqual([
      'fills',
      'none',
      'assists',
      'assists',
    ]);
  });

  it('용신을 정하지 않은 사주는 견주지 않고, 한글이 아니면 null이다', () => {
    const undecided = compareName('홍길동', owner('wood', null));
    expect([undecided?.needed, undecided?.grades, undecided?.provisional]).toEqual([
      null,
      [],
      false,
    ]);
    expect(compareName('Hong', owner('wood', 'fire'))).toBeNull();
  });
});

describe('소리 차례', () => {
  it('부딪치지 않는 오행은 언제나 셋이다', () => {
    for (const element of FIVE_ELEMENTS) expect(harmoniousElements(element)).toHaveLength(3);
    expect(harmoniousElements('wood')).toEqual(['wood', 'fire', 'water']);
  });

  it('성과 용신 25쌍 모두 차례가 있고, 부딪침이 없고, 필요한 기운이 들어간다', () => {
    for (const surname of FIVE_ELEMENTS) {
      for (const needed of FIVE_ELEMENTS) {
        const orders = soundOrdersFor(surname, needed);
        expect(orders.length, `${surname}-${needed}`).toBeGreaterThan(0);
        for (const [first, second] of orders) {
          expect(soundRelationOf(surname, first)).not.toBe('controlling');
          expect(soundRelationOf(first, second)).not.toBe('controlling');
          expect([first, second]).toContain(needed);
        }
      }
    }
  });

  it('성이 목이고 용신이 금이면(서로 누름) 사이를 잇는 수가 먼저 온다', () => {
    expect(soundOrdersFor('wood', 'metal')).toEqual([['water', 'metal']]);
  });
});

describe('이름 읽기', () => {
  it('손으로 읽은 이름: 홍길동은 모두 돕는 사이고, 배속을 바꾸면 섞인다', () => {
    const who = owner('wood', 'fire');
    expect(read('홍길동', who).ids).toEqual([
      'naming-flow-generating',
      'naming-needed-fills',
      'naming-method-differs',
    ]);
    expect(read('홍길동', who, 'modern-naming').ids[0]).toBe('naming-flow-mixed');
  });

  it('ㄹ 안내는 해례본 배속에서만, 경계 안내는 읽은 기운이 있을 때만 나온다', () => {
    expect(read('나라', owner('wood', 'fire')).ids).toContain('naming-method-unstated');
    expect(read('나라', owner('wood', 'fire'), 'modern-naming').ids).not.toContain(
      'naming-method-unstated',
    );
    expect(read('나라', owner('wood', 'fire', true)).ids).toContain('naming-needed-tentative');
    expect(read('가가', owner('wood', 'fire', true)).ids).not.toContain('naming-needed-tentative');
  });

  it('글자가 하나뿐이면 읽지 않는다', () => {
    const comparison = compareName('김', owner('wood', 'fire'));
    expect(comparison === null ? null : readName(CARDS, comparison, 'easy')).toEqual([]);
  });

  it('소리 차례 125가지 × 용신 6가지 × 배속 2가지: 사이 한 장, 필요한 기운 한 장이 꼭 나오고 카드가 모두 쓰인다', () => {
    const seen = new Set<string>();
    const names = SYLLABLES.flatMap((a) =>
      SYLLABLES.flatMap((b) => SYLLABLES.map((c) => `${a}${b}${c}`)),
    );
    for (const needed of [...FIVE_ELEMENTS, null]) {
      for (const variant of SOUND_ELEMENT_VARIANTS) {
        for (const name of names) {
          const { ids } = read(name, owner('wood', needed), variant);
          expect(ids.filter((id) => id.startsWith('naming-flow'))).toHaveLength(1);
          expect(ids.filter((id) => id.startsWith('naming-needed'))).toHaveLength(1);
          ids.forEach((id) => seen.add(id));
        }
      }
    }
    read('라라', owner('wood', 'fire', true)).ids.forEach((id) => seen.add(id));
    expect([...seen].sort()).toEqual(CARDS.map((card) => card.id).sort());
  });

  it('누르는 사이에만 해 볼 방법이 붙고, 전문가 모드는 원문 요약을 보인다', () => {
    const { points } = read('가마', owner('wood', 'water'));
    expect(points.filter((point) => point.remedy !== null).map((point) => point.cardId)).toEqual([
      'naming-flow-controlling',
    ]);
    const comparison = compareName('가마', owner('wood', 'water'));
    const expert = comparison === null ? [] : readName(CARDS, comparison, 'expert');
    expect(expert[0]?.text).toContain('상극');
  });
});
