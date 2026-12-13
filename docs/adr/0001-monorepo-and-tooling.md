# ADR-0001 모노레포 구조와 개발 도구

- 상태: 채택
- 날짜: 2026-12-13
- 관련: [PLAN D1](../PLAN.md#13-이-plan에서-정하는-기술-결정), [T0.1](../tasks/T0.1-repo-setup.md)

## 배경

- 계산 엔진은 웹과 분리해 단독으로 테스트해야 하고(NFR-ACC-05), v2의 궁합·성명학 모듈도 같은 엔진을 재사용한다.
- 지식 데이터(테이블·규칙 카드)는 엔진과 웹이 함께 쓴다.
- 코딩 규칙(any 금지, 매직 넘버 금지, 함수 30줄, JSDoc, 2칸 들여쓰기)을 사람이 아니라 도구가 검사해야 한다.

## 결정

| 항목 | 선택 | 버전 (2026-12-13) |
| --- | --- | --- |
| 저장소 구조 | pnpm 워크스페이스 모노레포: `apps/*`, `packages/*` | - |
| 패키지 관리자 | pnpm (corepack이 `packageManager` 필드로 버전 고정) | 12.29.0 |
| 런타임 | Node.js LTS (`.nvmrc`, `engines`) | 24 |
| 언어 | TypeScript strict + `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` | **6.0.3 (6.0.x 고정)** |
| 린트 | ESLint flat config + typescript-eslint `strictTypeChecked` + eslint-plugin-jsdoc | ESLint 10.17.0, typescript-eslint 8.75.0 |
| 포맷 | Prettier (2칸, 작은따옴표, 줄 너비 100) | 3.10.2 |
| 테스트 | Vitest (루트에서 전체 패키지 실행) | 5.1.2 |
| 내부 패키지 배포 방식 | 빌드 없이 TypeScript 소스를 직접 export (`"exports": "./src/index.ts"`) | - |

### TypeScript를 6.0.x로 고정한 이유

TypeScript 최신판은 7.0.2이지만, typescript-eslint 8.75.0이 `typescript >=4.8.4 <6.1.0`만 지원한다. 린트의 타입 기반 규칙(any 전파 검사 등)이 핵심이므로 린트와 호환되는 6.0.x를 쓴다. typescript-eslint가 7.x를 지원하면 다시 검토한다.

### 린트로 강제하는 규칙

| 규칙 | 수준 | 근거 |
| --- | --- | --- |
| `@typescript-eslint/no-explicit-any` | 오류 | any 금지 |
| `@typescript-eslint/no-magic-numbers` (-1·0·1 허용, 테스트 파일 제외) | 오류 | 매직 넘버 금지 |
| `@typescript-eslint/naming-convention` | 오류 | camelCase / UPPER_CASE 상수 / PascalCase 타입·컴포넌트 |
| `max-lines-per-function` 30줄 (빈 줄·주석 제외) | 경고 | 30줄 넘으면 분리 검토 |
| `jsdoc/require-jsdoc` (공개 함수) | 경고 | 함수에 JSDoc |

## 대안

| 대안 | 채택하지 않은 이유 |
| --- | --- |
| npm 워크스페이스 | 의존성 격리가 약하고 설치가 느림 |
| Turborepo·Nx 추가 | 패키지 3개 규모에서는 과함. 빌드 캐시가 필요해지면 도입 검토 |
| 패키지별 빌드(dist) 후 사용 | 빌드 단계가 늘어남. Next.js `transpilePackages`로 소스를 직접 쓸 수 있음 |

## 결과

- `pnpm check` 하나로 lint·typecheck·test·format을 모두 검사한다.
- 스크립트 안에서 `pnpm`을 다시 호출하므로(`pnpm -r typecheck` 등) **`pnpm` 명령이 PATH에 있어야 한다.** 개발 PC에서 `corepack enable` 또는 pnpm 설치가 필요하다.
- pnpm 패키지 저장소는 같은 드라이브 루트(`D:\.pnpm-store`)에 생긴다 (pnpm 기본 동작: 하드링크를 쓰기 위해 프로젝트와 같은 드라이브에 둔다).
