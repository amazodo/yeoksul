/** 쉬운 모드의 글에 어려운 말이 없는지 (T20.1): 찾는 함수와, 지식 데이터의 쉬운 글 전부 */
import { describe, expect, it } from 'vitest';

import { listDaypickCards } from '../daypick';
import { getGunghapRows, listGunghapCards } from '../gunghap';
import { listHouseCards } from '../house';
import { listIchingCards } from '../iching';
import { getLuckRows } from '../luck';
import { listNamingCards } from '../naming';
import { listRuleCards } from '../rules';
import { getTopicRows } from '../topics';
import { GUNGHAP_TABLE_IDS, LUCK_TABLE_IDS, TOPIC_TABLE_IDS } from '../schema/table-rows';
import { listZiweiCards } from '../ziwei';

import { findHardWords } from './index';

describe('어려운 말 찾기', () => {
  it('한자, 역학 낱말, 한자음으로 부른 기운을 찾는다', () => {
    expect(findHardWords('태어난 날의 글자(일간)가 금(金)이에요.')).toEqual(['일간', '金']);
    expect(findHardWords('들어오는 토의 기운이 용신이에요. 용신은 하나예요.')).toEqual([
      '토의 기운',
      '용신',
    ]);
  });

  it('모양만 같은 보통 말은 잡지 않는다', () => {
    const plain =
      '일주일 동안 상관없는 일을 미뤄 두세요. 정관계나 편재난이 아니라, 삼일간 쉬어 가면 될 일지도 몰라요. 공을 세운 사람이 이야기를 지지하지 않아도 괜찮아요.';
    expect(findHardWords(plain)).toEqual([]);
  });
});

/** 풀이 카드 전부 */
const CARDS = [
  ...listRuleCards(),
  ...listGunghapCards(),
  ...listDaypickCards(),
  ...listZiweiCards(),
  ...listNamingCards(),
  ...listIchingCards(),
  ...listHouseCards(),
];

describe('지식 데이터의 쉬운 글', () => {
  it('풀이 카드의 쉬운 문장과 보완 문장에 어려운 말이 없다', () => {
    const hard = CARDS.flatMap(({ id, then }) =>
      [then.easy ?? '', then.easyNext ?? '', then.remedy ?? '']
        .flatMap(findHardWords)
        .map((word) => `${id}: ${word}`),
    );
    expect(CARDS.length).toBeGreaterThan(100);
    expect(hard).toEqual([]);
  });

  it('쉬운 모드가 그대로 쓰는 한 줄 표에 어려운 말이 없다', () => {
    const tables = [
      ...LUCK_TABLE_IDS.map((id) => [id, getLuckRows(id)] as const),
      ...TOPIC_TABLE_IDS.map((id) => [id, getTopicRows(id)] as const),
      ...GUNGHAP_TABLE_IDS.map((id) => [id, getGunghapRows(id)] as const),
    ];
    const hard = tables.flatMap(([id, rows]) =>
      rows.flatMap((row) =>
        Object.values(row)
          // 한 글자짜리 천간·지지는 줄을 찾는 열쇠다
          .filter((value) => typeof value === 'string' && value.length > 1)
          .flatMap((value) => findHardWords(value as string).map((word) => `${id}: ${word}`)),
      ),
    );
    expect(hard).toEqual([]);
  });

  it('자세한 문장은 짝이 되는 쉬운 문장이 있고, 쉬운 문장과 다르다', () => {
    const pairs = CARDS.flatMap(({ id, then }) => [
      { id, easy: then.easy, detail: then.detail },
      { id, easy: then.remedy, detail: then.remedyDetail },
    ]).filter(({ detail }) => detail !== undefined);
    expect(pairs.length).toBeGreaterThan(100);
    expect(pairs.filter(({ easy, detail }) => easy === undefined || easy === detail)).toEqual([]);
    // 별 이름만 다른 자미두수의 세 장과, 쉬운 문장만 줄인 주제별 풀이(T20.3)를 빼면 모두 역학 낱말이 있다
    const topicCards = new Set(listRuleCards().map(({ id }) => id));
    const plain = pairs.filter(
      ({ id, detail }) => !topicCards.has(id) && findHardWords(detail ?? '').length === 0,
    );
    expect(plain.map(({ id }) => id)).toEqual([
      'ziwei-star-yeomjeong',
      'ziwei-star-ubil',
      'ziwei-star-cheongong',
    ]);
  });

  it('이어질 때의 문장은 짝이 되는 쉬운 문장이 있고, 첫 문장만 다르다 (T20.3)', () => {
    const cards = CARDS.filter(({ then }) => then.easyNext !== undefined);
    expect(cards.length).toBeGreaterThan(30);
    const rest = (text = '') => text.split(/(?<=\.)\s+/u).slice(1);
    for (const { id, then } of cards) {
      expect(then.easy, id).toBeDefined();
      expect(then.easyNext, id).not.toBe(then.easy);
      expect(rest(then.easyNext), id).toEqual(rest(then.easy));
    }
  });
});
