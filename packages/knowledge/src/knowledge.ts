import { GLOSSARIES } from './generated/glossaries';
import { KNOWLEDGE_CORE } from './generated/knowledge';
import type { KnowledgeBundle } from './schema/document';

/**
 * 전체 지식 묶음 (검사·테스트용, 패키지 밖으로 내보내지 않는다).
 * 브라우저 코드는 필요한 쪽만 불러온다: 계산은 '@yeoksul/knowledge', 용어 풀이는 '@yeoksul/knowledge/glossary'
 */
export const KNOWLEDGE: KnowledgeBundle = { glossaries: GLOSSARIES, ...KNOWLEDGE_CORE };
