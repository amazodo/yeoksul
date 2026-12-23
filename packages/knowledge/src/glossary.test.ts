import { describe, expect, it } from 'vitest';

import { KNOWLEDGE } from './knowledge';

// T0.3 용어집 1차 범위 (PLAN 4.2) — 출처 미확보로 제외한 용어는 docs/tasks/T0.3-glossary.md 참고
const REQUIRED_TERM_IDS = [
  // 간지·오행·십신
  'cheongan',
  'jiji',
  'ganji',
  'ohaeng',
  'eumyang',
  'sipseong',
  // 지장간
  'jijanggan',
  'yeogi',
  'junggi',
  'jeonggi',
  'saryeong',
  // 12운성·합충·공망
  'sibi-unseong',
  'cheongan-hap',
  'chung',
  'gongmang',
  // 절기·시간
  'jeolgi',
  'jeorip',
  'jintaeyangsi',
  'jeongjasi',
  'yajasi',
];

// Q6 결정: 신살 1군 8종
const SINSAL_TIER1_IDS = [
  'cheoneul-gwiin',
  'yeokma',
  'dohwa',
  'hwagae',
  'yangin',
  'goegang',
  'baekho',
  'wonjin',
];

// PRD 7.3 금지 표현 가운데 용어 설명에 나오면 안 되는 낱말
const FORBIDDEN_WORDS = ['단명', '사망', '이혼', '재앙', '횡액', '흉사', '반드시'];

const entries = KNOWLEDGE.glossaries.flatMap((glossary) => glossary.entries);
const entryIds = new Set(entries.map((entry) => entry.id));

describe('용어집 1차 (T0.3)', () => {
  it('PLAN 1차 범위의 용어가 모두 있다', () => {
    const missing = REQUIRED_TERM_IDS.filter((id) => !entryIds.has(id));
    expect(missing).toEqual([]);
  });

  it('신살 1군 8종이 모두 있다', () => {
    const missing = SINSAL_TIER1_IDS.filter((id) => !entryIds.has(id));
    expect(missing).toEqual([]);
  });

  it('모든 항목에 내용을 확인한 출처가 있다', () => {
    const withoutSources = entries.filter((entry) => entry.sources.length === 0);
    expect(withoutSources.map((entry) => entry.id)).toEqual([]);
  });

  it('쉬운 설명과 전문 설명에 공포를 주는 표현이 없다', () => {
    const offending = entries.flatMap((entry) =>
      FORBIDDEN_WORDS.filter((word) => `${entry.easy} ${entry.expert}`.includes(word)).map(
        (word) => `${entry.id}: ${word}`,
      ),
    );
    expect(offending).toEqual([]);
  });
});
