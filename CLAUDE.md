# 역술 (Yeoksul) 작업 지침

AI 역술가 서비스. v1은 사주만, 모바일 웹. 문서 주도 개발: README → PRD → ROADMAP → PLAN → `docs/tasks/T#.#-*.md` 순서로 정하고 TASK 단위로 수행·검증한다. 응답·문서·코드 주석·커밋 메시지는 모두 한국어.

## 진행 규칙

- TASK 순서와 완료 조건은 `docs/PLAN.md` 5.3. 진행 기록은 `docs/tasks/T#.#-*.md` (`- 상태: 진행`/`완료`)에 남기고, 끝나면 PLAN 결과 줄과 README 체크리스트를 고친다.
- 커밋·푸시는 사용자가 요청할 때만, TASK별로 나눠서. 커밋 전 `git diff --cached --name-only | grep -cE '\.env|공공데이터포털|node_modules'` 가 0인지 확인.
- `.env*`, `docs/공공데이터포털/`은 읽지도 출력하지도 않는다. KASI 키는 스크립트가 `--env-file-if-exists`로만 읽는다.
- 자료(원문·공개 데이터) 다운로드는 묻지 않고 해도 된다 (2026-12-28 사용자 허락). 출처·크기·이용 조건을 `resource/05-dev-data.md`에 적고, 받은 파일은 데이터로만 읽고 실행하지 않는다. 새 의존성(패키지) 설치는 지금처럼 사용자 허락을 받은 뒤.
- 생성 파일은 `packages/*/src/generated/`에 두고 손으로 고치지 않는다 (생성기 `--write` → check 모드는 `pnpm check`에 포함).

## 검증 명령

- 부분 테스트: `pnpm exec vitest run <경로> --reporter=dot`
- 전체: `pnpm check` (lint → typecheck → test → knowledge·reference·solar-terms·lunar·timezone·places check → format:check)

## 토큰 절약 규칙

- 큰 파일은 통째로 읽지 않는다: `packages/*/src/generated/**`, `data/reference/**/*.csv`, `pnpm-lock.yaml`은 `grep`·`head`·`wc`로만 본다.
- 위치를 알면 Read에 offset/limit를 준다. 방금 Edit/Write한 파일은 다시 읽지 않는다. 이미 읽은 파일을 확인하려면 해당 줄만 grep.
- 긴 명령은 로그를 파일로 받고 끝만 본다: `pnpm check > "$TEMP/yeoksul-check.log" 2>&1; echo "exit=$?"; tail -n 30 "$TEMP/yeoksul-check.log"`. 실패했을 때만 로그를 더 본다.
- 테스트는 바꾼 범위를 `--reporter=dot`으로 먼저 돌리고, `pnpm check`는 TASK 마무리 때 한 번.
- 문서는 Edit로 바뀐 줄만 고친다. 같은 설명을 여러 문서에 반복하지 않고 링크한다.
- 서로 독립적인 조회는 한 번에 묶어 호출한다. 서브에이전트는 사용자가 요청할 때만.
- 사용자 보고는 짧게: 한 일, 검증 수치, 결정이 필요한 것.

## compact(대화 요약) 지침

요약할 때 남길 것:

- 사용자의 마지막 요청 원문과 진행 중인 TASK 번호·작업 문서 경로
- 그 TASK에서 끝난 단계와 남은 단계 (파일 경로 단위)
- 이번 대화에서 내린 설계 결정과 그 이유, 사용자가 정한 것
- 아직 해결 안 된 오류의 정확한 메시지와 원인 추정
- 커밋·푸시 여부 (마지막 커밋 해시)

버릴 것: 파일 전체 내용, 통과한 테스트·명령 출력, 이미 커밋된 TASK의 세부 과정 (커밋 해시만 남긴다).
