import { describe, expect, it } from 'vitest';

import { WEBFONT_HANJA_FORMS, webfontText } from './hanja-forms';

describe('webfontText', () => {
  it('웹폰트에 없는 간체자만 정자로 바꾸고 나머지는 그대로 둔다', () => {
    expect(webfontText('전왕 稼穑 · 日主弱, 官杀旺, 则以印绶为用')).toBe(
      '전왕 稼穡 · 日主弱, 官杀旺, 则以印綬为用',
    );
    expect(webfontText('庚 금(金)')).toBe('庚 금(金)');
  });

  it('바꾼 글자는 다시 바뀌지 않는다', () => {
    for (const target of WEBFONT_HANJA_FORMS.values()) {
      expect(webfontText(target)).toBe(target);
    }
  });
});
