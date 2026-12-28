/**
 * 주역 점 화면의 재료 (T12.4): 동전, 괘 이름, 풀이와 근거, 안내 문장의 표현 검사.
 */
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { headsOfByte, tossCoins } from './coins';
import {
  castOf,
  changedLinesOf,
  hexagramTitle,
  ICHING_CAUTION,
  ichingEvidenceOf,
  ichingReadingOf,
  lineLabel,
  REPEAT_NOTE,
} from './iching-view';

/** 한 바이트로 나올 수 있는 값의 수 */
const BYTE_VALUES = 256;

describe('동전', () => {
  it('256가지 바이트에서 앞면 0·1·2·3개가 1:3:3:1로 고르게 나온다', () => {
    const heads = Array.from({ length: BYTE_VALUES }, (_, byte) => headsOfByte(byte));
    expect([0, 1, 2, 3].map((count) => heads.filter((item) => item === count).length)).toEqual([
      32, 96, 96, 32,
    ]);
  });

  it('던지면 0~3이 나온다', () => {
    for (let count = 0; count < BYTE_VALUES; count += 1) {
      expect([0, 1, 2, 3]).toContain(tossCoins());
    }
  });
});

describe('얻은 괘', () => {
  it('첫 효가 변한 건괘: 이름, 바뀐 괘의 줄, 근거 카드', () => {
    const cast = castOf([3, 1, 1, 1, 1, 1]);
    expect(hexagramTitle(cast.original)).toBe('중천건(重天乾) — 하늘');
    expect(lineLabel(cast.lines[0] ?? { yang: false, changing: false })).toBe('양, 변함');
    expect(changedLinesOf(cast).map((line) => line.yang)).toEqual([
      false,
      true,
      true,
      true,
      true,
      true,
    ]);
    const reading = ichingReadingOf(cast, 'easy');
    expect(ichingEvidenceOf(reading).map((card) => card.id)).toEqual([
      'iching-read-few',
      'iching-hexagram-01',
      'iching-line-first',
      'iching-hexagram-44',
    ]);
  });

  it('화면 안내 문장에 금지 표현이 없다', () => {
    for (const text of [ICHING_CAUTION, REPEAT_NOTE]) expect(checkSentence(text)).toEqual([]);
  });
});
