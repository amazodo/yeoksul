/** 입력 칸 아래의 오류 문장. 칸의 aria-describedby가 이 id를 가리킨다 */
export function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (message === undefined) return null;
  return (
    <p id={id} className="text-sm leading-snug text-destructive">
      {message}
    </p>
  );
}
