/** 파일을 저장하지 못하는 앱 안의 브라우저 가리기 (T17.3) */
import { describe, expect, it } from 'vitest';

import { canSaveFile } from './save-text';

const ANDROID = 'Mozilla/5.0 (Linux; Android 15; SM-S921N';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15';

describe('파일을 저장할 수 있는 브라우저', () => {
  it.each([
    ['카카오톡 안드로이드', `${ANDROID}; wv) Chrome/140.0 Mobile Safari/537.36 KAKAOTALK/25.9.0`],
    ['카카오톡 아이폰', `${IPHONE} Mobile/15E148 KAKAOTALK 25.9.0`],
    ['안드로이드 웹뷰', `${ANDROID}; wv) Version/4.0 Chrome/140.0 Mobile Safari/537.36`],
    ['네이버 앱', `${IPHONE} Mobile/15E148 NAVER(inapp; search; 2000; 12.0)`],
    ['인스타그램', `${IPHONE} Mobile/15E148 Instagram 390.0`],
    ['페이스북', `${IPHONE} Mobile/15E148 [FBAN/FBIOS;FBAV/500.0]`],
    ['라인', `${IPHONE} Mobile/15E148 Safari Line/15.0.0`],
  ])('%s 안에서는 저장하지 못한다', (_name, userAgent) => {
    expect(canSaveFile(userAgent)).toBe(false);
  });

  it.each([
    ['크롬', `${ANDROID}) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36`],
    ['삼성 인터넷', `${ANDROID}) SamsungBrowser/28.0 Chrome/130.0 Mobile Safari/537.36`],
    ['사파리', `${IPHONE} Version/18.5 Mobile/15E148 Safari/604.1`],
    ['엣지', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0 Safari/537.36 Edg/140.0'],
  ])('%s에서는 저장한다', (_name, userAgent) => {
    expect(canSaveFile(userAgent)).toBe(true);
  });
});
