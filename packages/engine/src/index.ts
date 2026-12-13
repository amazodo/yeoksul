/**
 * 사주 계산 엔진의 공개 진입점.
 * - ganji: 육십갑자, 천간·지지 속성, 상생·상극 (T0.4)
 * 만세력·시간 보정·4주 산출 모듈은 Phase 1(T1.1~)에서 추가한다.
 */
export const ENGINE_PACKAGE_NAME = '@yeoksul/engine';

export * from './ganji';
