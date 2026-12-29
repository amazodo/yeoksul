/** 재물·관계·건강 관리의 기본 풀이 표 (T17.5)와 한눈에 보기의 '나는' (T18.5): 빠진 짝, 용어, 금지 표현, 장기와 병 */
import { describe, expect, it } from 'vitest';

import { checkSentence } from './expression';
import {
  FIVE_ELEMENTS,
  HEALTH_PATTERNS,
  SELF_POWERS,
  STEMS,
  STRENGTH_LEVELS,
  TEN_GODS,
  WEALTH_AMOUNTS,
} from './index';
import { getTopicRows } from './topics';

/** 기본 풀이 한 묶음의 글 */
const BASE_ROWS = [
  ...getTopicRows('topic-wealth'),
  ...getTopicRows('topic-spouse'),
  ...getTopicRows('topic-health'),
];
const HEALTH_TEXTS = [
  ...getTopicRows('topic-health').flatMap((row) => [row.headline, row.text, row.caution, row.tip]),
  ...getTopicRows('topic-health-missing').map((row) => row.text),
];

describe('주제의 기본 풀이 표 (T17.5)', () => {
  it('재물 아홉, 배우자 자리 열, 건강 여섯, 빈 기운 다섯이 빠짐없이 하나씩 있다', () => {
    const wealth = getTopicRows('topic-wealth').map((row) => `${row.amount} ${row.strength}`);
    const pairs = WEALTH_AMOUNTS.flatMap((a) => STRENGTH_LEVELS.map((s) => `${a} ${s}`));
    expect(wealth.sort()).toEqual(pairs.sort());
    expect(getTopicRows('topic-spouse').map((row) => row.god)).toEqual([...TEN_GODS]);
    expect(getTopicRows('topic-health').map((row) => row.pattern)).toEqual([...HEALTH_PATTERNS]);
    expect(getTopicRows('topic-health-missing').map((row) => row.element)).toEqual([
      ...FIVE_ELEMENTS,
    ]);
  });

  it('한눈에 보기: 태어난 날의 글자 열과 내 힘 넷이 빠짐없이 하나씩 있고, 한마디는 사람으로 끝난다', () => {
    const stems = getTopicRows('topic-self-stems');
    expect(stems.map((row) => row.stem)).toEqual([...STEMS]);
    expect(stems.filter((row) => !row.headline.endsWith(' 사람'))).toEqual([]);
    expect(
      getTopicRows('topic-self-powers')
        .map((row) => row.power)
        .sort(),
    ).toEqual([...SELF_POWERS].sort());
  });

  it('말에 한자·사주 용어·금지 표현이 없고, 같은 말이 되풀이되지 않는다', () => {
    const texts = [
      ...BASE_ROWS.flatMap((row) => [row.headline, row.text, row.caution, row.tip]),
      ...getTopicRows('topic-health-missing').map((row) => row.text),
      ...getTopicRows('topic-self-stems').map((row) => row.headline),
      ...getTopicRows('topic-self-powers').map((row) => row.text),
    ];
    for (const text of texts) {
      expect(text).not.toMatch(/[\u4e00-\u9fff]/u);
      expect(text).not.toMatch(/용신|희신|기신|일간|일지|월지|십신|비겁|식상|재성|관성|인성/u);
      expect(checkSentence(text), text).toEqual([]);
    }
    expect(new Set(texts).size).toBe(texts.length);
  });

  it('관계의 말은 성별과 결혼 여부를 전제하지 않는다', () => {
    for (const row of getTopicRows('topic-spouse')) {
      const text = [row.headline, row.text, row.caution, row.tip].join(' ');
      expect(text).not.toMatch(/남편|아내|부부|배우자|결혼|이혼|남자|여자|연인/u);
    }
  });

  it('건강 관리의 말은 장기와 병, 치료를 말하지 않는다 (PRD 7.3)', () => {
    for (const text of HEALTH_TEXTS) {
      expect(text).not.toMatch(
        /심장|간장|폐|신장|위장|비장|방광|혈압|당뇨|질환|질병|병|증상|치료|약/u,
      );
    }
  });
});
