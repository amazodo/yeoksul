/** 펼친 글 상자의 줄 수 */
const TEXT_ROWS = 8;

/** 복사가 막혔을 때 펼치는 글 상자. 누르면 모두 선택되어 직접 복사할 수 있다 (T17.3, T18.8) */
export function OpenedText({ label, text }: { label: string; text: string }) {
  return (
    <textarea
      readOnly
      aria-label={label}
      rows={TEXT_ROWS}
      value={text}
      onClick={(event) => {
        event.currentTarget.select();
      }}
      className="w-full rounded-md border bg-background p-3 text-base text-foreground"
    />
  );
}
