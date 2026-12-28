import { Noto_Serif_KR, Noto_Serif_TC } from 'next/font/google';
import localFont from 'next/font/local';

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

/*
 * 제목 글꼴 (T16.1): 첫 화면 제목·메뉴 이름·머리글 이름·오늘의 일진에 쓰는 글자만 담은 작은 파일 둘 (합쳐 18KB).
 * 글자 목록은 display-text.ts, 받는 방법은 scripts/fetch-display-fonts.ts. 첫 화면에 바로 보여 미리 받는다.
 */

/** 한글 제목: 함렛 700 */
export const hahmletDisplay = localFont({
  src: '../assets/fonts/hahmlet-display.woff2',
  weight: '700',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-hahmlet',
});

/** 다른 화면의 칸 제목: 함렛 700. 그 화면을 열어 글자가 나올 때만 받는다 (T16.2) */
export const hahmletSections = localFont({
  src: '../assets/fonts/hahmlet-sections.woff2',
  weight: '700',
  display: 'swap',
  adjustFontFallback: false,
  preload: false,
  variable: '--font-hahmlet-sections',
});

/** 윤도와 여덟 글자의 한자: 노토 세리프 700 */
export const notoSerifDisplay = localFont({
  src: '../assets/fonts/noto-serif-kr-display.woff2',
  weight: '700',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-noto-serif-display',
});
