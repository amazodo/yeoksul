# 한국천문연구원 OpenAPI 활용 요약 (공공데이터포털)

> 원본 자료는 `docs/공공데이터포털/`에 있으며, **인증키가 들어 있어 git에서 제외**한다. 이 문서는 키를 뺀 요약이다.
> 출처: 공공데이터포털 OpenAPI 활용가이드 — 음양력 정보제공 서비스 v1.1(2017-05-04), 특일 정보제공 서비스 v1.4(2020-06-09), 활용신청 상세 화면(2026-12-13)

## 1. 인증키 관리

- 인증키는 루트의 `.env.local`에만 둔다 (git 제외).
- 변수 이름: **`DATA_GO_KR_SERVICE_KEY`** — 수집 스크립트(T1.2)는 이 이름으로 키를 읽는다.
- 작업 도구(Claude Code)는 권한 설정상 `.env*` 파일을 읽거나 쓸 수 없으므로, 변수 이름은 사용자가 맞춘다.
- 공공데이터포털은 같은 키를 **인코딩된 형태**(`%2F`, `%3D` 포함)와 **디코딩된 형태**(`/`, `=` 포함)로 보여 준다. 수집 스크립트는 키에 `%`가 있으면 이미 인코딩된 키로 보고 **다시 인코딩하지 않는다** (이중 인코딩 시 인증 오류).
- 요청 파라미터 이름은 `ServiceKey`.

## 2. 음양력 정보 (`LrsrCldInfoService`)

- 엔드포인트: `https://apis.data.go.kr/B090041/openapi/service/LrsrCldInfoService/{오퍼레이션}`
- 응답 형식: XML (가이드 기준). 데이터 갱신: 연 1회. 초당 최대 30건.
- 활용신청 상태: **확인 필요** (`docs/공공데이터포털/음양력정보.md`가 비어 있음)

| 오퍼레이션 | 설명 | 요청 | 주요 응답 |
| --- | --- | --- | --- |
| `getLunCalInfo` | 양력일 → 음력 정보 | `solYear`, `solMonth`(필수), `solDay`(선택) | `lunYear`, `lunMonth`, `lunDay`, `lunLeapmonth`(평/윤), `lunNday`(음력 월 일수), `lunSecha`(세차), `lunWolgeon`(월건), `lunIljin`(일진), `solJd`(율리우스적일) |
| `getSolCalInfo` | 음력일 → 양력 정보 | `lunYear`, `lunMonth`(필수), `lunDay`(선택) | 위와 같음 |
| `getSpcifyLunCalInfo` | 특정 음력일의 여러 해 양력 날짜 | `fromSolYear`, `toSolYear`, `lunMonth`, `lunDay`, `leapMonth` | 위와 같음 |
| `getJulDayInfo` | 율리우스적일 → 날짜 정보 | `solJd` | 위와 같음 |

**사주 검증에 쓸 때 주의**

- `lunSecha`(세차)는 **음력 설 기준**이다. 가이드 예시에서 양력 2015-01-01이 `갑오(甲午)`로 나온다. 사주 연주는 **입춘 기준**이므로 **연주 검증에 쓰지 않는다.**
- `lunWolgeon`(월건)이 음력 월 기준인지 절기 기준인지는 가이드에 없다. T1.2에서 절입일 전후 날짜로 확인하기 전까지 월주 검증에 쓰지 않는다.
- `lunIljin`(일진)은 날짜 단위 간지이므로 **일주 검증(NFR-ACC-01)에 쓴다.**
- `solDay`를 빼고 월 단위로 요청하면 한 달 치를 한 번에 받을 수 있다 (1908~2050년 ≈ 1,716회 요청).

## 3. 특일 정보 (`SpcdeInfoService`)

- 엔드포인트: `https://apis.data.go.kr/B090041/openapi/service/SpcdeInfoService/{오퍼레이션}`
- 응답 형식: XML 기본, `_type=json`으로 JSON. 데이터 갱신: 연 1회.
- 활용신청: 개발계정, 자동승인, 활용기간 2026-12-13 ~ 2028-12-13, 기능별 일일 트래픽 10,000건, 이용허락범위 제한 없음

| 오퍼레이션 | 설명 |
| --- | --- |
| `getHoliDeInfo` | 국경일 |
| `getRestDeInfo` | 공휴일 |
| `getAnniversaryInfo` | 기념일 |
| **`get24DivisionsInfo`** | **24절기** |
| `getSundryDayInfo` | 잡절 (토왕용사 등) |

**24절기 조회 (`get24DivisionsInfo`) — 절입 시각 기준값**

- 요청: `solYear`(필수), `solMonth`(선택), `ServiceKey`, `_type`, `numOfRows`
- 응답 항목: `locdate`(YYYYMMDD), `dateName`(절기 이름), **`kst`(한국표준시각 HHMM)**, **`sunLongitude`(태양 황경, 도)**, `dateKind`(03 = 24절기)
- `kst` 값 끝에 공백이 붙어 올 수 있다 (예: `0610 `) → 공백 제거 후 사용
- **분 단위 절입 시각**을 주므로 PLAN T1.2(b)의 기준값으로 쓴다. 제공 연도 범위는 T1.2에서 조사한다.
- 데이터는 월력요항 발표 후 갱신되며 24절기는 매년 11월경 업데이트된다.

**T1.2 수집에서 확인한 사항 (2026-12-21)**

- 제공 연도: **1920~2028년**만 자료가 있다 (1900~2150년을 연 단위로 요청해 확인, 해마다 24개). 1908~1919년·2029~2050년 출생은 KASI 기준값이 없다.
- `kst`는 모든 해에 UTC+9 기준으로 보인다 (1954~1961년 UTC+8:30 시기에도 30분 차이가 없음, `data/reference/kasi-solar-terms/meta.yaml` 메모).
- 자정을 `2400`으로 적는 경우가 있다 (1950-01-20 24:00 = 1950-01-21 00:00).
- `sunLongitude`는 2004~2020·2022·2024년에만 값이 있고 나머지 해는 비어 있다.
- 음양력 `getLunCalInfo`는 `solDay`를 빼고 `numOfRows`를 31 이상으로 주면 한 달 치를 한 번에 준다. `lunIljin`은 `갑자(甲子)` 형식이다.
