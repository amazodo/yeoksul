import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { defineRowSchema } from '../schema/table';
import type { RowSchemaRegistry } from './table-rows';
import { validateKnowledge } from './validate';

// 테스트용 자료 목록 (resource/*.md에 정의된 것으로 가정)
const KNOWN_SOURCE_IDS = new Set(['SJ-P18', 'SJ-B25', 'CM-P04']);

// 테스트용 행 스키마
const SAMPLE_ROW_SCHEMA = defineRowSchema({
  stem: z.string(),
  element: z.enum(['wood', 'fire', 'earth', 'metal', 'water']),
});

// 학파 프로파일이 변형을 고르는 테이블 (테이블 ID, 변형) — 예시 프로파일이 가리킨다
const PROFILE_TABLES = [
  ['hidden-stems', 'modern-common'],
  ['twelve-stages', 'yin-reverse'],
  ['branch-destructions', 'modern-common'],
  ['sinsal-yangin', 'yang-stems'],
  ['yongsin-roles', 'hansin-example'],
  ['eokbu-yongsin', 'output-first'],
  ['gyeokguk-selection', 'combination-first'],
] as const;

// 테스트용 행 스키마 등록부
const TEST_ROW_SCHEMAS: RowSchemaRegistry = {
  'sample-stems': SAMPLE_ROW_SCHEMA,
  ...Object.fromEntries(PROFILE_TABLES.map(([id]) => [id, SAMPLE_ROW_SCHEMA])),
};

/** 파일 이름 → YAML 내용으로 검증을 실행한다 */
function run(files: Record<string, string>, rowSchemas: RowSchemaRegistry = TEST_ROW_SCHEMAS) {
  const sourceFiles = Object.entries(files).map(([path, text]) => ({ path, text }));
  return validateKnowledge(sourceFiles, { knownSourceIds: KNOWN_SOURCE_IDS, rowSchemas });
}

/** 결과에서 (코드, 경로) 쌍만 뽑는다 */
function codesWithPaths(result: ReturnType<typeof run>) {
  return result.issues.map((issue) => [issue.code, issue.path]);
}

const GLOSSARY = `
kind: glossary
id: core
title: 핵심 용어
entries:
  - id: jijanggan
    term: 지장간
    hanja: 支藏干
    easy: 지지 속에 숨어 있는 천간
    expert: 지지에 소장된 천간. 여기·중기·본기로 나눈다
    related: [saryeong]
    sources:
      - id: SJ-P18
        locator: "<표Ⅱ-1>"
  - id: saryeong
    term: 사령
    easy: 그 달에 힘을 쓰는 천간
    expert: 월 절입 후 경과 일수에 따라 지장간 중 하나가 월령을 맡는 것
    sources: [SJ-P18]
`;

/** 용어집 항목 하나짜리 문서를 만든다 (sources 줄을 바꿔 끼운다) */
function glossaryWith(provenanceLines: string): string {
  return `
kind: glossary
id: probe
title: 점검
entries:
  - id: probe-term
    term: 점검 용어
    easy: 쉬운 설명
    expert: 전문 설명
${provenanceLines}`;
}

const SAMPLE_TABLE = `
kind: table
id: sample-stems
title: 천간 (테스트)
sources: [CM-P04]
rows:
  - { stem: 甲, element: wood }
  - { stem: 乙, element: wood, sources: [SJ-P18] }
`;

const PROFILE = `
kind: schoolProfile
id: default
title: 기본
settings:
  jasiRule: jeongJasi
  trueSolarTime: longitude
  yongsin: { primary: eokbu, alsoShow: [johu], expertOnly: [gyeokguk], diseaseHuisin: keep, balanced: hold, borderOutput: keep }
  gyeokgukBasis: tugan
  sinsal: { display: reference, basis: day, showAlternateBasis: true }
  gongmang: { basis: day, showAlternateBasis: true }
  elementDistribution: { hiddenStems: main-first }
  strength: { monthBasis: main, border: none, roots: basic, combinations: none }
  special:
    {
      boundRoots: false,
      falseFollow: false,
      followChild: ratio,
      followStrong: month,
      hwagi: season,
      jeonwang: basic,
      jeonwangYongsin: hold,
      heldYongsin: hold,
    }
tableVariants:
  hidden-stems: modern-common
  twelve-stages: yin-reverse
  branch-destructions: modern-common
  sinsal-yangin: yang-stems
  yongsin-roles: hansin-example
  eokbu-yongsin: output-first
  gyeokguk-selection: combination-first
sources: [SJ-P18]
`;

/** 예시 프로파일이 가리키는 테이블 문서들 (파일 이름 → YAML) */
function profileTableFiles(): Record<string, string> {
  return Object.fromEntries(
    PROFILE_TABLES.map(([id, variant]) => [
      `${id}.yaml`,
      `kind: table\nid: ${id}\nvariant: ${variant}\ntitle: 예시\nsources: [SJ-P18]\nrows:\n  - { stem: 甲, element: wood }\n`,
    ]),
  );
}

/** 학파를 바꿔 끼울 수 있는 규칙 카드 문서 */
function ruleCardsWith(school: string): string {
  return `
kind: ruleCards
id: sample-rules
title: 예시 규칙
cards:
  - id: strong-wood
    title: 목이 강한 경우
    school: ${school}
    confidence: medium
    when:
      all:
        - { fact: chart.dayMaster.element, op: eq, value: wood }
        - not: { fact: chart.elements.wood, op: lte, value: 1 }
    then:
      statement: 목 기운이 강한 경향이 있다
      tags: [personality]
    sources: [SJ-P18]
`;
}

describe('validateKnowledge — 정상 데이터', () => {
  it('용어집·테이블·프로파일·규칙 카드가 모두 통과한다', () => {
    const result = run({
      'glossary.yaml': GLOSSARY,
      'table.yaml': SAMPLE_TABLE,
      'profile.yaml': PROFILE,
      'rules.yaml': ruleCardsWith('default'),
      ...profileTableFiles(),
    });
    expect(result.issues).toEqual([]);
    expect(result.bundle.glossaries).toHaveLength(1);
    expect(result.bundle.tables.find((table) => table.id === 'sample-stems')?.variant).toBe(
      'default',
    );
  });

  it("출처 인용 'SJ-P18'을 { id } 객체로 정규화한다", () => {
    const result = run({ 'glossary.yaml': GLOSSARY });
    const entries = result.bundle.glossaries[0]?.entries;
    expect(entries?.[0]?.sources).toEqual([{ id: 'SJ-P18', locator: '<표Ⅱ-1>' }]);
    expect(entries?.[1]?.sources).toEqual([{ id: 'SJ-P18' }]);
  });
});

describe('validateKnowledge — 출처 규칙 (완료 조건 1)', () => {
  it('자료 ID 형식이 틀리면 INVALID_SOURCE_ID', () => {
    const result = run({ 'g.yaml': glossaryWith('    sources: [sj-p18]') });
    expect(codesWithPaths(result)).toEqual([['INVALID_SOURCE_ID', 'entries[0].sources[0]']]);
  });

  it('resource/에 없는 자료 ID면 UNKNOWN_SOURCE_ID', () => {
    const result = run({ 'g.yaml': glossaryWith('    sources: [SJ-P99]') });
    expect(codesWithPaths(result)).toEqual([['UNKNOWN_SOURCE_ID', 'entries[0].sources[0]']]);
  });

  it('sources가 없으면 MISSING_SOURCES', () => {
    const result = run({ 'g.yaml': glossaryWith('    references: [SJ-B25]') });
    expect(codesWithPaths(result)).toEqual([['MISSING_SOURCES', 'entries[0].sources']]);
  });

  it('references의 자료 ID도 형식·존재를 검사한다', () => {
    const result = run({
      'g.yaml': glossaryWith('    sources: [SJ-P18]\n    references: [XX-1, NM-B99]'),
    });
    expect(codesWithPaths(result)).toEqual([
      ['INVALID_SOURCE_ID', 'entries[0].references[0]'],
      ['UNKNOWN_SOURCE_ID', 'entries[0].references[1]'],
    ]);
  });
});

describe('validateKnowledge — 문서 모양', () => {
  it('YAML 문법 오류(키 중복)는 YAML_PARSE_ERROR', () => {
    const result = run({ 'bad.yaml': 'kind: glossary\nkind: table\n' });
    expect(result.issues.map((issue) => issue.code)).toContain('YAML_PARSE_ERROR');
  });

  it('정의하지 않은 필드는 SCHEMA_ERROR', () => {
    const yaml = glossaryWith('    sources: [SJ-P18]\n    termm: 오타');
    expect(codesWithPaths(run({ 'g.yaml': yaml }))).toEqual([['SCHEMA_ERROR', 'entries[0]']]);
  });

  it('kind가 없으면 SCHEMA_ERROR', () => {
    const result = run({ 'g.yaml': 'id: x\ntitle: 제목\n' });
    expect(result.issues.map((issue) => issue.code)).toEqual(['SCHEMA_ERROR']);
  });
});

describe('validateKnowledge — 테이블', () => {
  it('행 스키마가 등록되지 않은 테이블은 UNREGISTERED_TABLE', () => {
    const result = run({ 't.yaml': SAMPLE_TABLE }, {});
    expect(codesWithPaths(result)).toEqual([['UNREGISTERED_TABLE', 'id']]);
  });

  it('테이블 출처가 없고 행에도 없으면 그 행만 MISSING_SOURCES', () => {
    const yaml = SAMPLE_TABLE.replace('sources: [CM-P04]\n', '');
    expect(codesWithPaths(run({ 't.yaml': yaml }))).toEqual([
      ['MISSING_SOURCES', 'rows[0].sources'],
    ]);
  });

  it('행 스키마에 맞지 않는 값은 SCHEMA_ERROR', () => {
    const yaml = SAMPLE_TABLE.replace('element: wood }', 'element: tree }');
    expect(codesWithPaths(run({ 't.yaml': yaml }))).toEqual([['SCHEMA_ERROR', 'rows[0].element']]);
  });

  it('행의 자료 ID도 검사한다', () => {
    const yaml = SAMPLE_TABLE.replace('sources: [SJ-P18] }', 'sources: [SJ-P77] }');
    expect(codesWithPaths(run({ 't.yaml': yaml }))).toEqual([
      ['UNKNOWN_SOURCE_ID', 'rows[1].sources[0]'],
    ]);
  });
});

describe('validateKnowledge — 중복과 참조', () => {
  it('같은 문서 ID가 두 번 나오면 두 번째가 DUPLICATE_ID', () => {
    const result = run({ 'a.yaml': GLOSSARY, 'b.yaml': GLOSSARY });
    const duplicates = result.issues.filter((issue) => issue.code === 'DUPLICATE_ID');
    expect(duplicates.map((issue) => [issue.file, issue.path])).toEqual([
      ['b.yaml', 'entries[0].id'],
      ['b.yaml', 'entries[1].id'],
      ['b.yaml', 'id'],
    ]);
  });

  it('프로파일이 없는 테이블 변형을 가리키면 UNKNOWN_TABLE_REFERENCE', () => {
    const tables = Object.entries(profileTableFiles()).filter(
      ([name]) => name !== 'twelve-stages.yaml',
    );
    expect(codesWithPaths(run({ ...Object.fromEntries(tables), 'p.yaml': PROFILE }))).toEqual([
      ['UNKNOWN_TABLE_REFERENCE', 'tableVariants.twelve-stages'],
    ]);
  });

  it('프로파일은 기호 어휘에 없는 변형을 고를 수 없다 (SCHEMA_ERROR)', () => {
    const yaml = PROFILE.replace('twelve-stages: yin-reverse', 'twelve-stages: no-such-variant');
    const result = run({ ...profileTableFiles(), 'p.yaml': yaml });
    expect(codesWithPaths(result)).toContainEqual(['SCHEMA_ERROR', 'tableVariants.twelve-stages']);
  });

  it('없는 관련 용어는 UNKNOWN_GLOSSARY_REFERENCE', () => {
    const yaml = GLOSSARY.replace('related: [saryeong]', 'related: [nothing]');
    expect(codesWithPaths(run({ 'g.yaml': yaml }))).toEqual([
      ['UNKNOWN_GLOSSARY_REFERENCE', 'entries[0].related[0]'],
    ]);
  });

  it('규칙 카드 조건은 등록된 사실과 그 값 종류에 맞아야 한다 (T2.8)', () => {
    const unknown = ruleCardsWith('common').replace(
      'chart.elements.wood, op: lte',
      'chart.strength, op: lte',
    );
    expect(codesWithPaths(run({ 'r.yaml': unknown }))).toEqual([
      ['UNKNOWN_RULE_FACT', 'cards[0].when.all[1].not.fact'],
    ]);
    const cases = [
      ['{ fact: chart.elements.wood, op: in, value: [wood] }', 'in을 수에'],
      ['{ fact: chart.elements.wood, op: gte, value: 9 }', '범위 밖'],
      ['{ fact: chart.elements.wood, op: gte, value: 1.5 }', '정수 아님'],
      ['{ fact: chart.hourKnown, op: gte, value: true }', '참·거짓에 gte'],
      ['{ fact: chart.dayMaster.element, op: eq, value: tree }', '없는 오행'],
      ['{ fact: chart.dayMaster.element, op: in, value: [] }', '빈 목록'],
    ] as const;
    for (const [condition, label] of cases) {
      const yaml = ruleCardsWith('common').replace(
        '{ fact: chart.dayMaster.element, op: eq, value: wood }',
        condition,
      );
      expect(codesWithPaths(run({ 'r.yaml': yaml })), label).toEqual([
        ['RULE_FACT_VALUE', 'cards[0].when.all[0]'],
      ]);
    }
    const inList = ruleCardsWith('common').replace(
      'op: eq, value: wood }',
      'op: in, value: [wood, fire] }',
    );
    expect(run({ 'r.yaml': inList }).issues).toEqual([]);
  });

  it('궁합 문서는 두 사람 사실만, 나머지 문서는 원국·운 사실만 쓴다 (T10.3)', () => {
    const pairCondition = '{ fact: pair.dayStem.same, op: eq, value: true }';
    const chartCondition = '{ fact: chart.hourKnown, op: eq, value: true }';
    const document = (id: string, condition: string) => `
kind: ruleCards
id: ${id}
title: 예시 규칙
cards:
  - id: sample-card
    title: 예시
    school: common
    confidence: low
    when: ${condition}
    then: { statement: 두 글자가 같다 }
    sources: [SJ-P18]
`;
    const codes = (id: string, condition: string) =>
      codesWithPaths(run({ 'r.yaml': document(id, condition) }));
    expect(codes('gunghap', pairCondition)).toEqual([]);
    expect(codes('personality', chartCondition)).toEqual([]);
    expect(codes('gunghap', chartCondition)).toEqual([['UNKNOWN_RULE_FACT', 'cards[0].when.fact']]);
    expect(codes('personality', pairCondition)).toEqual([
      ['UNKNOWN_RULE_FACT', 'cards[0].when.fact'],
    ]);
  });

  it("규칙 카드의 학파는 'common' 또는 실제 프로파일이어야 한다", () => {
    expect(run({ 'r.yaml': ruleCardsWith('common') }).issues).toEqual([]);
    expect(codesWithPaths(run({ 'r.yaml': ruleCardsWith('unknown-school') }))).toEqual([
      ['UNKNOWN_PROFILE_REFERENCE', 'cards[0].school'],
    ]);
  });
});
