import { describe, expect, it } from 'vitest';

import { extractSourceIds } from './resource-ids';

describe('extractSourceIds', () => {
  it('표 첫 칸의 자료 ID만 정의로 인식한다', () => {
    const markdown = [
      '| ID | 서명 |',
      '| --- | --- |',
      '| SJ-B01 | 연해자평 |',
      '| DV-D23 | 한국천문연구원 음양력 변환 |',
      '본문에서 SJ-P99를 언급만 한다.',
      '| 1군 | SJ-P07 |',
    ].join('\n');
    expect(extractSourceIds([markdown])).toEqual(new Set(['SJ-B01', 'DV-D23']));
  });

  it('여러 파일의 ID를 합친다', () => {
    const ids = extractSourceIds(['| CM-P04 | a |', '| NM-P01 | b |']);
    expect([...ids].sort()).toEqual(['CM-P04', 'NM-P01']);
  });
});
