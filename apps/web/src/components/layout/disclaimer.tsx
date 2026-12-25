import { DISCLAIMER_TEXT } from '@/lib/site';

/** 면책 문구 (PRD 7.4): 화면 하단에 늘 표시한다. 결과 이미지에도 같은 글을 넣는다 (T6.3) */
export function Disclaimer() {
  return (
    <footer className="border-t bg-muted/60">
      <p className="mx-auto w-full max-w-3xl px-4 py-5 text-xs leading-relaxed text-muted-foreground">
        {DISCLAIMER_TEXT}
      </p>
    </footer>
  );
}
