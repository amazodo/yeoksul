/**
 * 제목 글꼴(font-display)로 그리는 글자 (T16.1). 글꼴 파일에는 여기 적힌 글자만 들어 있다.
 * 글을 바꾸면 `pnpm fonts:display`로 파일을 다시 받는다. 빠진 글자는 display-text.test.ts(목록과 파일)와
 * e2e/display-font.spec.ts(실제 화면과 파일)가 찾는다.
 */
import {
  DAYPICK_TITLE,
  GUNGHAP_TITLE,
  HOUSE_TITLE,
  ICHING_TITLE,
  NAMING_TITLE,
  RESULT_TITLE,
  WAYS_TITLE,
  ZIWEI_TITLE,
} from '@/features/navigation/paths';

import { SERVICE_NAME } from './site';

/** 첫 화면 제목 두 줄 */
export const HOME_HEADLINE = ['쉬운 말로', '풀어 주는 사주'] as const;
/** 첫 화면 메뉴 제목 */
export const MENU_HEADING = '무엇을 볼까요';
/** 첫 화면 풀이 예시 제목 */
export const SAMPLE_HEADING = '이렇게 풀어 드려요';

/** 함렛으로 그리는 글 */
export const HANGUL_DISPLAY_TEXTS: readonly string[] = [
  SERVICE_NAME,
  ...HOME_HEADLINE,
  MENU_HEADING,
  SAMPLE_HEADING,
  NAMING_TITLE,
  ICHING_TITLE,
  DAYPICK_TITLE,
  WAYS_TITLE,
  HOUSE_TITLE,
  GUNGHAP_TITLE,
  ZIWEI_TITLE,
  'ㄱㄴㅁㅅㅇ',
  // 첫 화면의 예시 사주와 오늘의 띠 동물 (T20.1, T20.2)
  '무쇠 보석 봄비 쥐소호랑이토끼용뱀말양원숭이닭개돼지의 날',
  // 날 고르기 칸의 오늘 날짜와 일진
  '0123456789월일 갑을병정무기경신임계 자축인묘진사오미신유술해',
];

/**
 * 첫 화면이 아닌 화면의 칸 제목 (T16.2). 첫 화면을 늦추지 않게 다른 파일에 담고 미리 받지 않는다.
 * 앞 파일에 있는 글자는 담지 않는다
 */
export const SECTION_DISPLAY_TEXTS: readonly string[] = [
  RESULT_TITLE,
  '한눈에 보기',
  '내 여덟 글자 내 안의 다섯 기운 나에게 맞는 기운 타고난 별 두 사람의 여덟 글자 내 별의 점수 나머지 열한 자리 소리와 기운',
  '큰 나무 덩굴 해 등불 큰 산 밭 무쇠 보석 큰 강 봄비',
  '원국표 오행 분포 주제별 풀이 강약과 용신 운의 흐름 원국 풀이 참고 정보: 신살 건 이어서 보기',
  '결과 이미지 AI 상담 계산 과정 설정 경계 근처 출생 — 사주가 달라질 수 있습니다 풀이 내려받기',
  '한자 (있으면) 타고난 사주 사주와 이름 부모님과 이름 부모님의 사주 이름에 담으면 좋은 기운',
  '첫인상 이름의 뜻 소리와 오행 소리의 흐름 이름으로 본 네 시기 바람을 담은 이름 추천 담아 둔 이름',
  '사주와 부모님도 함께 보기 (선택) 이름의 점수 직접 지을 때 어울리는 첫소리 이름 주인의 사주 넣기 아버지 어머니',
  '처음 나온 괘 변하는 자리 이번에 읽을 글 바뀐 괘 이번 점의 점수 동전 던지기',
  '년 이달에 권하는 날 다른 날 일월화수목금토',
  '집의 방향 함께 볼 사람 공간마다 살펴보기 우리 집 종합 든든한 점 먼저 해 볼 일 나에게 맞는 방향',
  '방향 풀이 나와 집 현관 잠자는 방 부엌과 화장실 거실, 빛과 바람 집 둘레 집의 크기와 상태',
  '두 사람의 원국표 각자에게 필요한 기운 잘 맞는 점 맞춰 갈 점 참고할 점 비교한 글자',
  '각자의 배우자 자리 궁합 이미지 상대의 사주 입력 나 상대',
  '내 명반의 점수 열두 자리 나를 보는 자리 (명궁) 재물, 일, 바깥 활동 힘이 되는 것 살필 것',
  '태어난 해가 붙인 네 가지 변화 나머지 열한 자리의 별 자미 천기 태양 무곡 천동 염정 천부 태음',
  '록권과기 탐랑 거문 천상 천량 칠살 파군 입력한 사주 정보가 없습니다 참고 (근거와 셈법)',
  '때의 흐름 올해 다음 해 집의 내력 이사 온 길로 본 집 지은 때로 본 집',
  '올해와 이번 달 년에 반기는 쪽 년에 조용히 두는 쪽',
  '대길 길 보통 흉 대흉 점 동서남북쪽',
  '으로 나서 보세요 그나마 나아요 가려는 이 아주 좋아요 잘 맞아요 은 무난해요 힘이 덜 실리는 때예요 다른 쪽',
];

/** 노토 세리프로 그리는 한자: 간지 22자, 오행, 천간합 그림의 合 */
export const HANJA_DISPLAY_TEXTS: readonly string[] = [
  '甲乙丙丁戊己庚辛壬癸',
  '子丑寅卯辰巳午未申酉戌亥',
  '木火土金水',
  '合',
];
