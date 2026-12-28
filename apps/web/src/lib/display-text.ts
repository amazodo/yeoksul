/**
 * 제목 글꼴(font-display)로 그리는 글자 (T16.1). 글꼴 파일에는 여기 적힌 글자만 들어 있다.
 * 글을 바꾸면 `pnpm fonts:display`로 파일을 다시 받는다 (display-text.test.ts가 빠진 글자를 찾는다).
 */
import {
  DAYPICK_TITLE,
  GUNGHAP_TITLE,
  HOUSE_TITLE,
  ICHING_TITLE,
  NAMING_TITLE,
  ZIWEI_TITLE,
} from '@/features/navigation/paths';

import { SERVICE_NAME } from './site';

/** 첫 화면 제목 두 줄 */
export const HOME_HEADLINE = ['근거를 보여주는', '사주 분석'] as const;
/** 첫 화면 메뉴 제목 */
export const MENU_HEADING = '무엇을 볼까요';
/** 첫 화면 근거 보기 제목 */
export const EVIDENCE_HEADING = '판단마다 근거가 따라와요';

/** 함렛으로 그리는 글 */
export const HANGUL_DISPLAY_TEXTS: readonly string[] = [
  SERVICE_NAME,
  ...HOME_HEADLINE,
  MENU_HEADING,
  EVIDENCE_HEADING,
  NAMING_TITLE,
  ICHING_TITLE,
  DAYPICK_TITLE,
  HOUSE_TITLE,
  GUNGHAP_TITLE,
  ZIWEI_TITLE,
  'ㄱㄴㅁㅅㅇ',
  '0123456789월일',
];

/** 노토 세리프로 그리는 한자: 간지 22자, 오행, 천간합 그림의 合 */
export const HANJA_DISPLAY_TEXTS: readonly string[] = [
  '甲乙丙丁戊己庚辛壬癸',
  '子丑寅卯辰巳午未申酉戌亥',
  '木火土金水',
  '合',
];
