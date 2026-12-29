/** 앱 안의 브라우저 가리기와 밖에서 여는 주소 (T17.3·T17.6) */
import { describe, expect, it } from 'vitest';

import { isInAppBrowser, outsideUrlOf } from './in-app-browser';

const ANDROID = 'Mozilla/5.0 (Linux; Android 15; SM-S921N';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15';

describe('앱 안의 브라우저', () => {
  it.each([
    ['카카오톡 안드로이드', `${ANDROID}; wv) Chrome/140.0 Mobile Safari/537.36 KAKAOTALK/25.9.0`],
    ['카카오톡 아이폰', `${IPHONE} Mobile/15E148 KAKAOTALK 25.9.0`],
    ['안드로이드 웹뷰', `${ANDROID}; wv) Version/4.0 Chrome/140.0 Mobile Safari/537.36`],
    ['네이버 앱', `${IPHONE} Mobile/15E148 NAVER(inapp; search; 2000; 12.0)`],
    ['인스타그램', `${IPHONE} Mobile/15E148 Instagram 390.0`],
    ['페이스북', `${IPHONE} Mobile/15E148 [FBAN/FBIOS;FBAV/500.0]`],
    ['라인', `${IPHONE} Mobile/15E148 Safari Line/15.0.0`],
  ])('%s은(는) 앱 안이다', (_name, userAgent) => {
    expect(isInAppBrowser(userAgent)).toBe(true);
  });

  it.each([
    ['크롬', `${ANDROID}) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36`],
    ['삼성 인터넷', `${ANDROID}) SamsungBrowser/28.0 Chrome/130.0 Mobile Safari/537.36`],
    ['사파리', `${IPHONE} Version/18.5 Mobile/15E148 Safari/604.1`],
    ['엣지', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0 Safari/537.36 Edg/140.0'],
  ])('%s은(는) 앱 안이 아니다', (_name, userAgent) => {
    expect(isInAppBrowser(userAgent)).toBe(false);
  });
});

describe('밖에서 여는 주소', () => {
  const HOME = 'https://example.com/';

  it('카카오톡은 안드로이드와 아이폰 모두 카카오톡의 주소를 쓴다', () => {
    const expected = 'kakaotalk://web/openExternal?url=https%3A%2F%2Fexample.com%2F';
    expect(outsideUrlOf(HOME, `${ANDROID}; wv) KAKAOTALK/25.9.0`)).toBe(expected);
    expect(outsideUrlOf(HOME, `${IPHONE} KAKAOTALK 25.9.0`)).toBe(expected);
  });

  it('안드로이드의 다른 앱은 크롬을 부르고, 주소 뒤의 값은 넘기지 않는다', () => {
    expect(outsideUrlOf(`${HOME}saju?from=app#top`, `${ANDROID}; wv) Instagram 390.0`)).toBe(
      'intent://example.com/saju#Intent;scheme=https;package=com.android.chrome;end',
    );
  });

  it('아이폰의 다른 앱은 방법이 없다', () => {
    expect(outsideUrlOf(HOME, `${IPHONE} Instagram 390.0`)).toBeNull();
  });
});
