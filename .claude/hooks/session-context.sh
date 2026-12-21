#!/usr/bin/env bash
# compact·resume 직후 작업 맥락을 다시 넣는 SessionStart 훅.
# 요약이 놓친 "지금 어디까지 했나"를 저장소 상태에서 직접 읽어 짧게 알려 준다.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

next_task=$(grep -m1 -E '^- \[ \] T[0-9]+\.[0-9]+' README.md 2>/dev/null | sed 's/^- \[ \] //')
active_docs=$(grep -l -E '^- 상태: 진행' docs/tasks/*.md 2>/dev/null | tr '\n' ' ')
changed=$(git status --short 2>/dev/null | head -n 20)
recent=$(git log --oneline -5 2>/dev/null)

ctx="[작업 맥락 자동 복원 — compact/resume 후]
- 다음 TASK(README 체크리스트): ${next_task:-없음}
- 진행 중 작업 문서: ${active_docs:-없음} (필요한 절만 골라 읽을 것)
- 커밋 안 된 변경:
${changed:-  (없음)}
- 최근 커밋:
${recent}
- 규칙: 한국어로 응답·문서·주석·커밋 / 커밋·푸시는 사용자 요청 시에만 / .env*·docs/공공데이터포털/ 읽기 금지 / 토큰 절약 규칙은 CLAUDE.md"

jq -n --arg c "$ctx" '{hookSpecificOutput: {hookEventName: "SessionStart", additionalContext: $c}}'
