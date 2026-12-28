import { DAYPICK_CARDS } from './generated/daypick-cards';
import { DAYPICK_TABLES } from './generated/daypick-tables';
import { EXPRESSION_POLICIES } from './generated/expression-policy';
import { GLOSSARIES } from './generated/glossaries';
import { GUNGHAP_CARDS } from './generated/gunghap-cards';
import { HOUSE_CARDS } from './generated/house-cards';
import { HOUSE_TABLES } from './generated/house-tables';
import { ICHING_CARDS } from './generated/iching-cards';
import { ICHING_TABLES } from './generated/iching-tables';
import { KNOWLEDGE_JUDGMENTS } from './generated/judgments';
import { KNOWLEDGE_CORE } from './generated/knowledge';
import { NAMING_CARDS } from './generated/naming-cards';
import { NAMING_TABLES } from './generated/naming-tables';
import { RULE_CARDS } from './generated/rule-cards';
import { ZIWEI_CARDS } from './generated/ziwei-cards';
import { ZIWEI_TABLES } from './generated/ziwei-tables';
import type { KnowledgeBundle } from './schema/document';

/**
 * 전체 지식 묶음 (검사·테스트용, 패키지 밖으로 내보내지 않는다).
 * 브라우저 코드는 필요한 쪽만 불러온다: 계산은 '@yeoksul/knowledge', 용어 풀이는 '@yeoksul/knowledge/glossary',
 * 규칙 카드는 '@yeoksul/knowledge/rules', 분야별 카드는 '/gunghap'·'/naming'·'/iching'·'/daypick'·'/ziwei'·'/house', 판단 표는 '@yeoksul/knowledge/judgments'
 */
export const KNOWLEDGE: KnowledgeBundle = {
  glossaries: GLOSSARIES,
  ruleCards: [
    ...RULE_CARDS,
    ...GUNGHAP_CARDS,
    ...NAMING_CARDS,
    ...ICHING_CARDS,
    ...DAYPICK_CARDS,
    ...ZIWEI_CARDS,
    ...HOUSE_CARDS,
  ],
  expressionPolicies: EXPRESSION_POLICIES,
  ...KNOWLEDGE_CORE,
  tables: [
    ...KNOWLEDGE_CORE.tables,
    ...KNOWLEDGE_JUDGMENTS,
    ...ICHING_TABLES,
    ...DAYPICK_TABLES,
    ...ZIWEI_TABLES,
    ...HOUSE_TABLES,
    ...NAMING_TABLES,
  ],
};
