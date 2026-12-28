# 기준 데이터 (골든 테스트용)

엔진 계산 결과를 대조할 **기준 데이터**를 모아 두는 곳입니다. 지식 데이터(`packages/knowledge/data/`)가 "규칙과 표"라면, 이 폴더는 "정답이 알려진 사례"입니다.

- 설계 결정: [ADR-0003](../../docs/adr/0003-reference-datasets.md) · TASK: [T0.12](../../docs/tasks/T0.12-reference-datasets.md)
- 검사: `pnpm reference:check` (`pnpm check`에 포함)
- 수집: `pnpm reference:collect:lunar`, `pnpm reference:collect:solar-terms`, `pnpm reference:collect:timezone` (스크립트: `packages/knowledge/scripts/reference/`)

## 1. 구조

```
data/reference/
├── README.md
├── kasi-lunar/             meta.yaml + days.<연도>.csv       음양력·일진 (T1.2)
├── kasi-solar-terms/       meta.yaml + solar-terms.csv       절입 시각 (T1.2)
├── timezone-transitions/   meta.yaml + transitions.csv       표준시·서머타임 전이 (T1.2)
├── timezone-world/         meta.yaml + zones.csv + countries.csv + transitions.csv   해외 시간대 목록·전이 (T6.4)
├── textbook-charts/        meta.yaml + charts.csv + judgments.csv   교재 예제 명조 (Phase 2)
├── classical-charts/       meta.yaml + charts.csv + judgments.csv   고전 수록 명조 (Phase 3)
├── expert-judgments/       meta.yaml + charts.csv + judgments.csv   용신 자문 블라인드 판정 (메타만, 실제 자문은 Phase 7)
├── ai-panel-judgments/     meta.yaml + charts.csv + judgments.csv   AI 모의 자문 블라인드 판정 (T3.11)
├── ai-panel-2-judgments/   meta.yaml + charts.csv + judgments.csv   AI 모의 검수 2차 블라인드 판정 (T8.2)
├── daeun-cases/            meta.yaml + cases.csv + conversions.csv  대운 대조 사례 (T4.2)
├── iching-text/            meta.yaml + texts.csv         『역경』 괘사와 효사 (T12.5)
├── ziwei-charts/           meta.yaml + charts.csv        자미두수 명반 120개 (T14.5)
└── name-hanja/             meta.yaml + characters.csv    인명용 한자의 음·획수·오행 (T11.5)
```

- 데이터셋 하나 = 폴더 하나. 폴더 이름이 데이터셋 ID다 (`meta.yaml`의 `id`와 같아야 한다).
- 데이터 파일은 CSV이고, 이름은 `<표 이름>.csv` 또는 나눠 담을 때 `<표 이름>.<조각>.csv`(예: `days.1908.csv`)다.
- 폴더 안의 모든 CSV는 `meta.yaml`의 `files`에 적혀 있어야 한다.

## 2. 메타 형식 (`meta.yaml`)

| 필드 | 뜻 |
| --- | --- |
| `kind` | 항상 `referenceDataset` |
| `id`, `title` | 데이터셋 ID(폴더 이름), 제목 |
| `purpose` | 무엇을 검증하는 데 쓰는지 (예: NFR-ACC-01) |
| `status` | `planned`(계획) / `collected`(수집됨) / `verified`(다른 출처와 대조 완료) |
| `collection.method` | `api` / `download`(파일 내려받기·변환) / `derived`(다른 데이터·라이브러리에서 계산) / `manual`(수작업 입력) |
| `collection.procedure` | 수집 절차 설명 |
| `collection.script` | 재수집 스크립트 경로 (`api`·`download`·`derived`는 수집 후 필수) |
| `collection.collectedAt` | 수집일 `YYYY-MM-DD` (수집 후 필수) |
| `coverage` | 범위 (예: `1908-01-01 ~ 2050-12-31 양력 날짜`) |
| `license` | 이용 조건 |
| `tables` | 표 정의: 이름, 설명, 열 목록(이름·형식·설명·`optional`) |
| `files` | 데이터 파일: 경로, 표 이름, 행 수, SHA-256 |
| `discrepancies` | 출처 사이의 불일치 목록 (설명, 출처, 처리) |
| `sources` / `references` / `note` | 지식 데이터와 같은 출처 규칙 — `sources`는 확인한 자료, `references`는 확인하지 못한 자료 |

### 상태별 규칙 (검사기가 확인)

| 상태 | 출처 | 파일 | 수집일·스크립트 |
| --- | --- | --- | --- |
| `planned` | `sources` 또는 `references`에 계획한 출처가 하나 이상 | 없어야 함 | 수집일 없음 |
| `collected`·`verified` | `sources` 하나 이상 | 하나 이상 | 수집일 필수, `api`·`download`·`derived`는 스크립트가 실제로 있어야 함 |

- 행 수와 SHA-256은 수집 스크립트가 파일을 쓸 때 함께 기록한다. 손으로 고친 파일은 검사에서 체크섬 불일치로 드러난다. 수작업(`manual`) 데이터셋은 `pnpm reference:seal <데이터셋 ID>`로 기록한다. 스크립트가 메타를 다시 쓰면 prettier로 서식을 맞춘다 (명령이 안내함).
- `verified`는 다른 출처와 대조를 마쳤다는 뜻이며, 대조 중 찾은 차이는 `discrepancies`에 남긴다 (예: 서머타임 날짜가 출처마다 다른 경우, NFR-ACC-06).

## 3. CSV 규칙

- UTF-8, 줄바꿈 LF, 첫 줄은 헤더(메타의 열 이름을 순서대로), 쉼표로 구분
- 값에 쉼표·따옴표·줄바꿈을 넣지 않는다 (따옴표 없는 단순 CSV)
- 빈 칸은 `optional: true`인 열에만 허용

| 열 형식 | 예 |
| --- | --- |
| `text` | `입춘` |
| `integer` | `-3`, `2050` |
| `decimal` | `126.980008`, `-0.5` (지수 표기 없이) |
| `boolean` | `true`, `false` |
| `date` | `1908-04-01` |
| `local-datetime` | `2019-02-04T12:14` (출처가 준 현지 시각 그대로, 시간대 없음) |
| `utc-datetime` | `1961-08-09T15:00Z`, `1908-03-31T15:32:08Z` (초는 필요할 때만) |
| `ganji` | `甲子` (육십갑자 60개 중 하나) |
| `source-id` | `SJ-B24` (resource 자료 ID 형식) |

## 4. 데이터셋별 수집 방법

### 4.1 `kasi-lunar` — 음양력·일진 (T1.2(a))

- 출처: 한국천문연구원 음양력 정보 `getLunCalInfo` (DV-D01). 월 단위로 요청한다 (1908~2050년 약 1,716회).
- 표 `days`: 양력 날짜, 음력 연·월·일, 윤달 여부, 일진(`lunIljin`), 율리우스적일.
- 세차(`lunSecha`)는 음력 설 기준이라 사주 연주와 다르므로 저장하지 않는다. 월건(`lunWolgeon`)은 절기 기준인지 확인되기 전까지 저장하지 않는다 ([KASI 요약](../../docs/kasi-openapi.md)).
- 파일: 연도별 `days.<연도>.csv`.

### 4.2 `kasi-solar-terms` — 절입 시각 (T1.2(b))

- 출처: 한국천문연구원 특일 정보 `get24DivisionsInfo` (DV-D02). `kst`(시각)와 `sunLongitude`(황경)를 준다. 제공 연도 범위를 먼저 조사하고, 범위가 좁으면 확보한 연도만 기준값으로 쓴다.
- 대조: KASI 천문우주정보 달력자료 (DV-D04).
- 표 `solar-terms`: 절기 이름, 태양 황경, 출처가 준 한국 시각(`local-datetime`). `kst` 값 끝의 공백은 지운다. 과거 표준시(UTC+8:30 등) 구간에서 이 시각이 어느 표준시 기준인지는 T1.2에서 확인해 `note`에 적는다.

### 4.3 `timezone-transitions` — 표준시·서머타임 전이 (T1.2(c))

- 출처: IANA tz database `Asia/Seoul` (DV-D24). 파일을 내려받지 않고 Node 내장 ICU의 tzdata(버전을 `note`에 기록)에서 오프셋이 바뀌는 순간을 계산한다 (`derived`). 대조: DV-D06~D09.
- 표 `transitions`: 전이 순간(UTC), 전이 전·후 UTC 오프셋(초), 서머타임 여부, 약칭. 1908년 이전 지방시(LMT)는 UTC+8:27:52라 초 단위로 적는다.
- 출처 사이에 날짜가 다르면 `discrepancies`에 남기고, 엔진은 그 구간을 경계 안내 대상에 넣는다 (NFR-ACC-06). 1908년 표준시 도입 일자는 여기서 확정한다 (Q2).

### 4.4 `textbook-charts` — 교재 예제 명조 (Phase 2)

- 출처: 입문서의 예제 명조 (SJ-B24, SJ-B27 등). 서적을 확보하지 못해 지금은 공개 원문 예제(『三命通會』 DV-D29, 『淵海子平大全』 DV-D14)로 대신한다 (T2.1).
- 표 `charts`: 사례 ID, 자료 ID, 위치, 성별, 출생 일시(자료에 있으면), 네 기둥 간지.
- 표 `judgments`: 사례 ID, 판단 항목, 값, 위치, 원문 용어 (한 판단이 한 행). 항목·값 어휘는 `packages/knowledge/src/schema/chart-judgments.ts`, 원문 용어를 어휘로 옮기는 규칙은 [T2.1 기록](../../docs/tasks/T2.1-textbook-charts.md#3-원문-용어--기호-어휘).
- `pnpm reference:check`가 사례 ID 중복, 자료 ID 목록, 월간 오호둔·시간 오서둔, 항목·값 어휘, 시주 없는 명조의 시주 판단을 검사한다. CSV를 고친 뒤 `pnpm reference:seal textbook-charts`로 메타의 행 수·SHA-256을 갱신한다 (`classical-charts`도 같은 표 구조라 같은 검사를 받는다).

### 4.5 `classical-charts` — 고전 수록 명조 (Phase 3)

- 출처: 『滴天髓阐微』 공개 원문(DV-D33) 예제 명조 249개, 판단 309건 (T3.2, [기록](../../docs/tasks/T3.2-classical-charts.md)). 『窮通寶鑑』(DV-D32)은 명조마다 판단이 없어 넣지 않고 T3.5 조후표 근거로 쓴다. 번역서(SJ-B03~B05, SJ-B12) 쪽 번호는 책을 확보하면 더한다.
- 표는 `textbook-charts`와 같다. 판단 항목은 `strength`·`gyeokguk`·`yongsin`·`huisin`·`gisin`이고, 원문이 판단을 미룬 경우는 값 `undecided`로 적는다. 원문 용어 대응표는 T3.2 기록에 있다. 일치율 기준선은 T3.10에서 기록한다 (PRD 11절).

### 4.6 `kr-places` — 출생지 대표 좌표 (T1.7)

- 출처: 기상청 동네예보 지점 좌표(위도, 경도) 정보 xlsx (DV-D30, 기상자료개방포털 자료실, 분기마다 갱신). 사람이 내려받아 `raw/`에 두면 `pnpm reference:collect:places`가 읽는다 (`download`). 원본은 커밋하지 않고 파일 이름·SHA-256을 `note`에 적는다 (`data/reference/*/raw/`는 `.gitignore`).
- 표 `places`: 행정구역코드, 시·도, 시·군·구(시·도 행은 빈 칸), 경도·위도(`decimal`, 소수 여섯째 자리), 출처의 위치 업데이트 날짜. 읍면동 행은 쓰지 않는다.
- 십진 경위도를 도·분·초 열과 대조하고, 국내 범위(경도 124~132°, 위도 33~39°)를 벗어나면 수집을 멈춘다.

### 4.7 `expert-judgments` — 용신 자문 블라인드 판정 (메타 준비, 실제 자문은 Phase 7)

- 출처: Q3 자문([제안](../../docs/proposal-q3.md#4-제안)). 현업 역술인 2명과 연구자 1명이 엔진 결과를 보지 않고 명조 24개(고전 12개, 무작위 12개)를 판정한다.
- 표는 `classical-charts`와 같고 판단 어휘도 같다. 자문자는 익명 ID로 적고, 의견 문장은 동의한 범위 안에서만 옮긴다.
- 판정용 명조에 실제 사용자의 생년월일은 쓰지 않는다. 무작위 명조는 날짜를 거치지 않고 둔법으로 만든다.
- T3.10에서 메타(`planned`)와 [판정지](../../docs/consultation/q3-judgment-sheet.md)·[응답 양식](../../docs/consultation/q3-response-form.md)을 만들었다. 표는 `charts`(판정지 번호·출처·네 기둥)와 `judgments`(번호·익명 번호·항목·값·방법·확신·메모)다.
- 자문자를 섭외하지 못해 1차 대조는 아래 `ai-panel-judgments`로 했다 (T3.11). 이 데이터셋은 실제 자문 결과만 담는다.

### 4.8 `ai-panel-judgments` — AI 모의 자문 블라인드 판정 (T3.11)

- 출처: 역할을 나눈 AI 판정자 셋(억부 쪽 역술인 `ai-p1`, 격국·조후 쪽 역술인 `ai-p2`, 연구자 `ai-r1`)이 엔진 결과와 저장소를 보지 않고 공개 고전 원문(DV-D31~D34)만 참조해 `expert-judgments`와 같은 판정지를 판정했다. 표와 어휘도 같다.
- 실제 자문을 대신하지 않는다. 같은 언어 모델이라 서로 닮을 수 있고, 고전 예제를 알아볼 수 있다. 용신 기본값 확정에는 쓰지 않고, 실제 자문에서 물을 것을 고르는 데 쓴다.
- 판정자 열이 있는 판단 표는 `reference:check`가 판정자마다 겹침을 센다. `charts`에 `source` 열이 없으면 자료 ID 검사를 건너뛴다.
- 엔진 대조: `packages/engine/src/chart/q3-panel.test.ts` (골든 파일 `__snapshots__/q3-panel.tsv`).

### 4.8.1 `ai-panel-2-judgments` — AI 모의 검수 2차 블라인드 판정 (T8.2)

- 출처: AI 판정자 넷(`ai-p1`·`ai-r1` Opus, `ai-p2`·`ai-l1` Sonnet, `ai-l1`은 원문을 보지 않는 학습자)이 명조 20개를 블라인드로 판정한 답([docs/review/ai-panel-2/](../../docs/review/ai-panel-2/))을 판정자 열만 더해 옮겼다. 표와 어휘는 4.8과 같고, `charts`에 고른 갈래(`category`) 열이 더 있다.
- 다수 의견은 넷 중 셋이다. 실제 자문을 대신하지 않는다 (4.8과 같은 한계).
- 엔진 대조: `packages/engine/src/chart/panel-2.test.ts` (골든 파일 `__snapshots__/panel-2.tsv`, T8.3).

### 4.9 `daeun-cases` — 대운 대조 사례 (T4.2)

- 출처: 공개 구현 세 곳의 테스트·골든 파일·문서 예제를 수작업으로 옮겼다. lunar-javascript(DV-D15), pysaju(DV-D17), jaeyeonling/saju(DV-D18)이고, 여기에 『三命通會』 「論大運」(DV-D29)의 환산 예가 더해진다. 출처가 적은 값만 넣는다.
- `cases`는 출생 사례다. `utcOffset`은 출처가 출생 일시를 읽는 고정 시차이고, `method`는 출처의 셈법(버림·반올림·시진·분)이다. 같은 출생이라도 셈법이 다르면 행을 나눈다.
- `conversions`는 거리(분)만 주어진 환산 예다.
- 엔진 대조는 T4.5에서 한다. 옮겨 적은 값은 엔진 절입 표로 40행 모두 맞춰 보았다 ([T4.2 기록](../../docs/tasks/T4.2-daeun-cases.md#결과)).

### 4.10 `timezone-world` — 해외 시간대 목록·전이 (T6.4)

- 출처: IANA `zone1970.tab`(tzdb 2026b, DV-D51)을 사람이 내려받아 `raw/`에 두면 `pnpm reference:collect:timezone-world`가 읽는다. 전이는 4.3과 같은 방법으로 Node 내장 ICU에서 계산한다 (`derived`).
- 표 `zones`: 시간대 이름, 나라 코드, 대표 도시 위도·경도, 설명(영어), ICU 한국어 일반 이름, 1900년 오프셋. 표 `countries`: 나라 코드와 ICU 한국어 이름. 표 `transitions`: 시간대별 전이 순간·전·후 오프셋·서머타임 보정량(초).
- 한국(KR)은 4.3 표를 쓰므로 뺀다. 서머타임 보정량을 이듬해 겨울로 추정하는 한계와 1970년 이전 합쳐진 시간대는 `discrepancies`에 적었다.

### 4.11 `iching-text`·`ziwei-charts`·`name-hanja` — 확장 분야 (T11.5·T12.5·T14.5)

- 내려받은 원본은 `raw/`에 두고, `pnpm reference:extract:{iching,ziwei,name-hanja}`가 CSV로 옮긴다. 출처와 이용 조건은 각 `meta.yaml`과 [개발 자료](../../resource/05-dev-data.md)에 있다.
- `iching-text`: 효 풀이 표의 길흉의 말이 원문과 같은지 `packages/knowledge/src/iching.test.ts`가 확인한다.
- `ziwei-charts`: `packages/engine/src/ziwei/charts.test.ts`가 명반을 견준다. 다른 곳의 갈래와 수가 바뀌면 시험이 실패한다.
- `name-hanja`: `pnpm name-hanja:generate`가 이 표로 `packages/knowledge/src/generated/name-hanja.ts`를 만든다.

## 5. 원칙

- **저작권**: 번역서·해설서의 문장을 옮기지 않는다. 명조(8글자)·출생 정보·판단 결과(정해진 어휘)와 쪽 번호만 기록한다 (PRD 11절).
- **개인정보**: 실존 인물의 이름은 적지 않고 사례 ID만 쓴다.
- **인증키**: 수집 스크립트는 공공데이터포털 키를 `.env.local`에서 읽고, 데이터·메타·로그에 남기지 않는다.
- **재현성**: `api`·`download` 데이터는 스크립트로 다시 만들 수 있어야 하고, 같은 입력이면 같은 파일(같은 체크섬)이 나와야 한다.

## 6. 골든 테스트에서 쓰기

- 테스트 파일(`*.test.ts`)에서 `node:fs`로 CSV를 읽는다 (패키지 소스 `src`에서는 Node 모듈을 쓰지 않는다).
- 상태가 `collected`·`verified`인 데이터셋만 대조에 쓴다. `planned`이면 테스트를 건너뛰고 그 사실을 출력한다.
