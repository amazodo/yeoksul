/**
 * 사주 계산 엔진의 공개 진입점.
 * - ganji: 육십갑자, 천간·지지 속성, 십신, 지장간, 12운성, 합충, 공망, 신살 (T0.4~T0.10)
 * - types: 출생 입력·계산 옵션·4주·계산 결과·입력 오류 등 공용 타입 (T1.1)
 * - calendar: 절입 시각 표(1900~2150)와 절·사주 연도 조회 (T1.4), 음양력 변환 (T1.5)
 * - time: 출생지 시간대(국내 Asia/Seoul, 해외 표·직접 정한 표준시)의 표준시·서머타임 변환, 건너뛴·두 번 있는 시각과 출처 불일치 기간의 대안 해석 (T1.6·T6.4), 진태양시(지방평균태양시) 사주 시계 (T1.7)
 * - 해외 시간대 목록·전이 표는 첫 화면 묶음에 넣지 않으려고 '@yeoksul/engine/world-time-zones'로 따로 내보낸다 (T6.4)
 * - place: 국내 시·도·시·군·구 출생지 검색과 대표 좌표 (T1.7)
 * - pillars: 4주 산출 — 입춘·12절(UTC 순간), 일진·시주(사주 시계), 정자시·야자시 (T1.8),
 *   경계 출생 감지와 시각 모름의 삼주·후보 (T1.9)
 * - chart: 원국 분석 — 십신·지장간·12운성·합충·공망·신살 1군 (T1.15)
 * - luck: 대운 — 순역·절입까지 거리·대운수·교운 순간·대운표, 시각 모름 하루 범위 (T4.5) · 세운·월운 — 입춘·12절 기준 간지와 기간 (T4.6) · 하루와 한 달의 운 (T17.2)
 * - fortune: 점수와 등급의 눈금 — 다섯 분야가 함께 쓴다 (T12.5)
 * - gunghap: 궁합 — 두 사주의 필요한 기운·일지·일간·오행 비교 (T10.2), 맞은 카드를 묶어 문장으로 (T10.4)
 * - iching: 주역 점 — 동전으로 얻은 괘, 변하는 효, 읽을 괘 (T12.2)
 * - daypick: 날 고르기 — 건제와 날의 신살, 할 일마다 좋은 까닭과 꺼리는 까닭 (T13.2)
 * - naming: 이름의 소리 오행 — 첫소리 배속 두 가지, 이웃한 소리의 관계 (T11.2)
 * - house: 집 살펴보기 — 여덟 방향과 팔택의 짝, 본명괘, 공간마다의 풀이와 점수 (T15.2·T15.5)
 * - ziwei: 자미두수 — 명궁·신궁, 오행국, 열두 궁의 별과 사화 (T14.2)
 * - qimen: 방향 고르기 — 기문둔갑의 국과 판, 할 일마다 좋은 쪽과 때 (T19.1)
 * - saju: 사주 계산 진입점 calculateSaju — 옵션 풀기, 지원 범위 확인, 계산 과정(trace) 기록 (T1.10)
 */
export const ENGINE_PACKAGE_NAME = '@yeoksul/engine';

export * from './calendar';
export * from './chart';
export * from './daypick';
export * from './fortune';
export * from './ganji';
export * from './gunghap';
export * from './house';
export * from './iching';
export * from './interpret';
export * from './pillars';
export * from './place';
export * from './qimen';
export * from './luck';
export * from './naming';
export * from './saju';
export * from './time';
export * from './types';
export * from './ziwei';
