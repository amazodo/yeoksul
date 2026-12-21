/** 면책 문구 (PRD 7.4): 화면 하단에 늘 표시한다 */
export function Disclaimer() {
  return (
    <footer className="border-t bg-muted/60">
      <p className="mx-auto w-full max-w-3xl px-4 py-5 text-xs leading-relaxed text-muted-foreground">
        이 서비스의 결과는 전통 역학 이론에 기반한 참고 정보이며, 과학적으로 검증된 예측이 아닙니다.
        건강·법률·재정 등 중요한 결정은 해당 분야 전문가와 상담하세요.
      </p>
    </footer>
  );
}
