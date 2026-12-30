/**
 * 지식 데이터 패키지의 공개 진입점 (브라우저에서도 사용).
 * - 데이터: 타입이 붙은 테이블 조회 getTableRows, 학파 프로파일 조회 getSchoolProfile·listSchoolProfiles
 * - 용어집은 '@yeoksul/knowledge/glossary', 규칙 카드는 '@yeoksul/knowledge/rules'에서 따로 받는다 (입력 화면 첫 JS를 줄이려고, T2.7·T2.8)
 * - 규칙 카드 조건의 사실 이름: RULE_FACTS (T2.8)
 * - 상수: 천간·지지·오행 등 기호 어휘 (Zod 없음)
 * - 타입: 스키마에서 나온 타입만 내보낸다 (Zod 런타임은 '@yeoksul/knowledge/schema'에서)
 */
export { getSchoolProfile, listSchoolProfiles } from './profiles';
export { getTableRows } from './tables';
export * from './schema/chart-judgments';
export * from './schema/constants';
export * from './schema/daypick-facts';
export * from './schema/gunghap-facts';
export * from './schema/house-facts';
export * from './schema/qimen-facts';
export * from './schema/iching-facts';
export * from './schema/luck-facts';
export * from './schema/naming-facts';
export * from './schema/rule-facts';
export * from './schema/topic-facts';
export * from './schema/ziwei-facts';
export type * from './schema/common';
export type * from './schema/document';
export type * from './schema/expression-policy';
export type * from './schema/glossary';
export type * from './schema/rows/ganji';
export type * from './schema/rows/daypick';
export type * from './schema/rows/iching';
export type * from './schema/rows/luck';
export type * from './schema/rows/naming';
export type * from './schema/rows/gyeokguk';
export type * from './schema/rows/hidden-stems';
export type * from './schema/rows/relations';
export type * from './schema/rows/sinsal';
export type * from './schema/rows/special-structures';
export type * from './schema/rows/ten-gods';
export type * from './schema/rows/yongsin';
export type * from './schema/rows/twelve-stages';
export type * from './schema/rows/house';
export type * from './schema/rows/qimen';
export type * from './schema/rows/ziwei';
export type * from './schema/rule-card';
export type * from './schema/school-profile';
export type * from './schema/table';
export type * from './schema/table-rows';
