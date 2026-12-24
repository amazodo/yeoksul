/**
 * Q3 용신 자문 판정지 (T3.10): 판정지 문서(docs/consultation/q3-judgment-sheet.md)의 명조가 q3SheetCases()와 같고,
 * 판정지에 엔진 결과와 명조 출처가 드러나지 않는지 본다.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { STEMS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import type { Ganji } from '../ganji/sexagenary';
import { Q3_CLASSICAL_CASE_IDS, q3SheetCases } from './q3-sheet.fixture';

/** 판정지 문서 */
const SHEET_TEXT = readFileSync(
  resolve(
    dirname(fileURLToPath(import.meta.url)),
    '../../../../docs/consultation/q3-judgment-sheet.md',
  ),
  'utf8',
);

/** 답안 절 제목 (명조 표와 답안 표를 가른다) */
const ANSWER_HEADING = '## 2. 답안';

/** 판정지 번호로 시작하는 표 줄 → 칸 (번호 포함) */
function sheetRows(text: string): string[][] {
  return text
    .split('\n')
    .filter((line) => line.startsWith('| Q3-'))
    .map((line) =>
      line
        .slice(1, -1)
        .split('|')
        .map((cell) => cell.trim()),
    );
}

/** 간지 → 두 글자 */
function ganjiText(ganji: Ganji | null): string {
  return ganji === null ? '' : `${ganji.stem}${ganji.branch}`;
}

/** 판정지에 나오면 안 되는 낱말: 명조 출처와 엔진 결과 표현 */
const FORBIDDEN_WORDS = ['dv-d33', 'random-', 'DV-D33', '신강', '신약', '중화(경계)', '판단 보류'];

describe('Q3 용신 자문 판정지 (T3.10)', () => {
  const cases = q3SheetCases();
  const [chartPart = '', answerPart = ''] = SHEET_TEXT.split(ANSWER_HEADING);

  it('명조 24개: 고전 12·무작위 12, 겹치는 명조 없음, 고전 명조의 일간 10개가 모두 나온다', () => {
    expect(cases.map((item) => item.sheetId)).toEqual(
      Array.from({ length: 24 }, (_, index) => `Q3-${String(index + 1).padStart(2, '0')}`),
    );
    const classical = cases.filter((item) => item.origin.startsWith('dv-d33-'));
    expect(classical.map((item) => item.origin).sort()).toEqual([...Q3_CLASSICAL_CASE_IDS]);
    const pillars = cases.map((item) =>
      [item.pillars.year, item.pillars.month, item.pillars.day, item.pillars.hour]
        .map(ganjiText)
        .join(' '),
    );
    expect(new Set(pillars).size).toBe(24);
    expect(new Set(classical.map((item) => item.pillars.day.stem))).toEqual(new Set(STEMS));
  });

  it('판정지 명조 표가 목록과 같다', () => {
    const expected = cases.map((item) => [
      item.sheetId,
      ganjiText(item.pillars.year),
      ganjiText(item.pillars.month),
      ganjiText(item.pillars.day),
      ganjiText(item.pillars.hour),
    ]);
    expect(sheetRows(chartPart)).toEqual(expected);
  });

  it('답안 표는 번호만 있고 비어 있으며, 판정지에 엔진 결과와 명조 출처가 없다', () => {
    const answers = sheetRows(answerPart);
    expect(answers.map((row) => row[0])).toEqual(cases.map((item) => item.sheetId));
    expect(answers.every((row) => row.slice(1).every((cell) => cell === ''))).toBe(true);
    for (const word of FORBIDDEN_WORDS) expect(SHEET_TEXT, word).not.toContain(word);
  });
});
