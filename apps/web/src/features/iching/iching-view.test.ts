/**
 * 주역 점 화면의 재료 (T12.4): 동전, 괘 이름, 풀이와 근거, 안내 문장의 표현 검사.
 */
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { headsOfByte, tossCoins } from './coins';
import {
  castOf,
  changedLinesOf,
  hexagramKoreanName,
  hexagramTitle,
  ICHING_CAUTION,
  ichingReadingOf,
  ichingReferenceOf,
  ichingScoreOf,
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
    expect(hexagramTitle(cast.original, 'expert')).toBe('중천건(重天乾) — 하늘');
    expect(hexagramTitle(cast.original, 'easy')).toBe('하늘');
    expect(hexagramKoreanName(cast.original)).toBe('중천건');
    expect(lineLabel(cast.lines[0] ?? { yang: false, changing: false })).toBe('이어진 줄, 변함');
    expect(changedLinesOf(cast).map((line) => line.yang)).toEqual([
      false,
      true,
      true,
      true,
      true,
      true,
    ]);
    const reading = ichingReadingOf(cast);
    expect(ichingReferenceOf(cast, reading).cards.map((card) => card.id)).toEqual([
      'iching-read-few',
      'iching-hexagram-01',
      'iching-line-first',
      'iching-hexagram-44',
    ]);
  });

  it('읽을 글과 셈한 내역을 화면의 말로 적는다', () => {
    const { result, texts, parts } = ichingScoreOf(castOf([1, 3, 1, 1, 1, 1]));
    expect([result.score, result.grade]).toEqual([70, 'good']);
    expect(texts).toHaveLength(1);
    expect(texts[0]?.label).toBe('처음 나온 괘 · 아래에서 둘째 줄의 글');
    expect(parts[0]).toBe(
      '처음 나온 괘 · 아래에서 둘째 줄의 글 「見龍在田，利見大人」: 이(利) 이로움 → 70점',
    );
    // 길흉의 말이 없는 글은 우리가 정했다고 밝힌다
    const plain = ichingScoreOf(castOf([3, 1, 1, 1, 1, 1]));
    expect(plain.parts[0]).toContain('이 서비스가 정했어요');
  });

  it('화면 안내 문장에 금지 표현이 없다', () => {
    const cast = castOf([3, 0, 1, 1, 1, 1]);
    const { basis, parts, notes } = ichingReferenceOf(cast, ichingReadingOf(cast));
    const texts = [ICHING_CAUTION, REPEAT_NOTE, basis ?? '', ...parts];
    for (const text of [...texts, ...notes.map((note) => note.text)]) {
      expect(checkSentence(text), text).toEqual([]);
    }
  });
});
