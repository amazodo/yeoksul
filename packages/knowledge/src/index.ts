/**
 * 지식 데이터 패키지의 공개 진입점.
 * - 데이터: 검증을 통과해 생성된 KNOWLEDGE (브라우저에서 그대로 사용)
 * - 타입: 스키마에서 나온 타입만 내보낸다 (Zod 런타임은 '@yeoksul/knowledge/schema'에서)
 */
export { KNOWLEDGE } from './generated/knowledge';
export type * from './schema';
