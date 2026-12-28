/** 제목 글꼴 파일에 화면 제목의 글자가 다 들어 있는지 (T16.1). 빠지면 그 글자만 다른 글꼴로 보인다 */
import { describe, expect, it } from 'vitest';

import glyphs from '@/assets/fonts/display-glyphs.json';

import { HANGUL_DISPLAY_TEXTS, HANJA_DISPLAY_TEXTS, SECTION_DISPLAY_TEXTS } from './display-text';

/** 글꼴에 없는 글자 */
function missing(texts: readonly string[], available: string): string[] {
  return Array.from(new Set(texts.join(''))).filter((character) => !available.includes(character));
}

describe('제목 글꼴의 글자', () => {
  it('함렛 파일에 한글 제목의 글자가 다 있다', () => {
    expect(missing(HANGUL_DISPLAY_TEXTS, glyphs['hahmlet-display'])).toEqual([]);
  });

  it('칸 제목의 글자는 두 함렛 파일 가운데 하나에만 있다 (T16.2)', () => {
    const first = glyphs['hahmlet-display'];
    const second = glyphs['hahmlet-sections'];
    expect(missing(SECTION_DISPLAY_TEXTS, `${first}${second}`)).toEqual([]);
    expect(Array.from(second).filter((character) => first.includes(character))).toEqual([]);
  });

  it('노토 세리프 파일에 간지 22자와 오행, 合이 다 있다', () => {
    expect(missing(HANJA_DISPLAY_TEXTS, glyphs['noto-serif-kr-display'])).toEqual([]);
  });
});
