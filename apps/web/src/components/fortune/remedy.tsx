/** 풀이 아래에 붙는 해 볼 일. 글과 같은 줄에 두되 바탕을 깔아 바로 눈에 띄게 한다 (T16.2) */
export function Remedy({ text, label = '해 볼 일' }: { text: string; label?: string }) {
  return (
    <p className="bg-secondary px-3.5 py-2.5" data-remedy>
      <span className="font-semibold text-primary">{label}</span> {text}
    </p>
  );
}
