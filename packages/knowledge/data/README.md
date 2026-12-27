# 지식 데이터 작성 안내

이 폴더의 YAML 파일이 지식 데이터의 **원본**입니다. `pnpm knowledge:generate`를 실행하면 검증을 통과한 데이터가 `src/generated/knowledge.ts`(표·학파 프로파일), `src/generated/glossaries.ts`(용어집), `src/generated/rule-cards.ts`(규칙 카드), `src/generated/gunghap-cards.ts`(궁합 카드)로 만들어지고, 엔진과 웹은 그 파일만 씁니다. 용어집은 `@yeoksul/knowledge/glossary`, 규칙 카드는 `@yeoksul/knowledge/rules`, 궁합 카드는 `@yeoksul/knowledge/gunghap`으로 따로 불러옵니다 (입력 화면 첫 JS에 문장을 싣지 않으려고).

## 폴더

| 폴더 | 종류 (`kind`) | 내용 |
| --- | --- | --- |
| `glossary/` | `glossary` | 용어집 |
| `tables/` | `table` | 기초 테이블 (간지, 지장간, 12운성, 합충 등) |
| `profiles/` | `schoolProfile` | 학파 프로파일 |
| `rules/` | `ruleCards` | 해석 규칙 카드. 조건의 사실 이름은 `src/schema/rule-facts.ts`(RULE_FACTS)에 있는 것만 쓴다 (T2.8). 궁합 카드(`gunghap.yaml`)만 `src/schema/gunghap-facts.ts`(GUNGHAP_FACTS)를 쓴다 (T10.3) |

폴더는 정리용이며, 종류는 파일 안의 `kind`로 정해집니다. 한 파일에 문서 하나를 씁니다.

## 출처 규칙 (PLAN 3.3)

| 필드 | 뜻 | 검사 |
| --- | --- | --- |
| `sources` | **내용을 실제로 확인한** 자료 | 필수. 비어 있으면 `MISSING_SOURCES` |
| `references` | 관련 있지만 **확인하지 못한** 자료 (보유하지 않은 서적 등) | 선택 |

- 자료 ID는 `resource/*.md`에 있어야 합니다 (`SJ-P18` 형식). 형식이 틀리면 `INVALID_SOURCE_ID`, 목록에 없으면 `UNKNOWN_SOURCE_ID`.
- 위치를 함께 적을 수 있습니다.

```yaml
sources:
  - SJ-P18                              # ID만
  - { id: SJ-P17, locator: "표1" }      # 위치까지
```

- 테이블은 테이블 전체에 `sources`를 쓰면 모든 행이 물려받습니다. 행마다 쓰면 그 행은 행의 출처를 씁니다.

## 예시

```yaml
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
      - { id: SJ-P18, locator: "<표Ⅱ-1>" }
```

```yaml
kind: table
id: hidden-stems
variant: modern-common        # 같은 테이블의 문헌·학파별 변형 (기본값 default)
title: 지장간 — 현대 보편표
sources:
  - { id: SJ-P18, locator: "<표Ⅱ-1>" }
rows:
  - { branch: 寅, ... }
```

새 테이블을 추가할 때는 행 모양을 `src/schema/table-rows.ts`의 등록부에 먼저 등록해야 합니다 (등록하지 않으면 `UNREGISTERED_TABLE`).

```yaml
kind: schoolProfile
id: default
title: 기본 프로파일
settings:
  jasiRule: jeongJasi
  # … (전체는 profiles/default.yaml)
tableVariants:                # 테이블 ID → 이 프로파일이 쓰는 변형
  hidden-stems: modern-common
  twelve-stages: yin-reverse
  branch-destructions: modern-common
  sinsal-yangin: yang-stems
sources: [SJ-P18]
```

학파 프로파일의 `tableVariants`는 변형이 둘 이상인 테이블만 키로 가지며, 값은 기호 어휘(`src/schema/constants.ts`의 `*_VARIANTS`)에 있는 변형이어야 합니다. 고른 `테이블ID@변형`이 데이터에 없으면 `UNKNOWN_TABLE_REFERENCE`입니다. 변형이 있는 테이블을 새로 만들면 `src/schema/school-profile.ts`의 `profileTableVariantsSchema`에도 추가합니다.

## 명령

| 명령 | 내용 |
| --- | --- |
| `pnpm knowledge:check` | 검증 + 생성 파일이 최신인지 확인 |
| `pnpm knowledge:generate` | 검증을 통과하면 생성 파일을 다시 만든다 |
