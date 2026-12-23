import { Noto_Serif_KR, Noto_Serif_TC } from 'next/font/google';

/*
 * 간지·한자 웹폰트 (NFR-WEB-03, T1.11 비교 기록).
 * Google Fonts는 한중일 글꼴을 unicode-range 조각으로 내려주므로, 화면에 나온 글자의 조각만 받는다.
 * 빌드 때 받아 자체 호스팅하고(next/font), 미리 받기(preload)는 하지 않는다.
 * 굵기는 400 하나만 둔다: 굵기마다 @font-face가 100개 넘게 늘어 첫 화면을 막는 CSS가 두 배가 된다.
 * 굵은 한자(머리글 로고, 경계 후보의 다른 기둥)는 브라우저가 합성한다 (T2.7).
 */

/** 기본 한자 글꼴: KS X 1001 한자 4,888자를 모두 덮는다 */
export const notoSerifKr = Noto_Serif_KR({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-noto-serif-kr',
});

/** 대체 한자 글꼴: KR 조각에 없는 인용 자형(清·為·罡·葢·临)을 채운다 */
export const notoSerifTc = Noto_Serif_TC({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-noto-serif-tc',
});
