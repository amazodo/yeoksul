/**
 * 사주 계산 엔진의 공개 진입점.
 * - ganji: 육십갑자, 천간·지지 속성, 십신, 지장간, 12운성, 합충, 공망, 신살 (T0.4~T0.10)
 * - types: 출생 입력·계산 옵션·4주·계산 결과·입력 오류 등 공용 타입 (T1.1)
 * - calendar: 절입 시각 표(1900~2150)와 절·사주 연도 조회 (T1.4), 음양력 변환 (T1.5)
 * - time: 국내 표준시·서머타임 변환, 건너뛴·두 번 있는 시각과 출처 불일치 기간의 대안 해석 (T1.6)
 * 진태양시·4주 산출 모듈은 T1.7~T1.10에서 추가한다.
 */
export const ENGINE_PACKAGE_NAME = '@yeoksul/engine';

export * from './calendar';
export * from './ganji';
export * from './time';
export * from './types';
