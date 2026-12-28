/**
 * 코도사 표시 (T16.1): 첫 화면의 윤도를 줄인 것. 고리 둘과 맨 위의 붉은 창 하나. 이름 옆에 놓는 장식이라
 * 화면 읽기에서는 뺀다. 탭 아이콘(app/icon.svg)도 같은 모양이다.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="none">
      <path
        d="M8.5 3.01A15 15 0 0 1 23.5 3.01L19.5 9.94A7 7 0 0 0 12.5 9.94Z"
        className="fill-seal"
      />
      <circle cx="16" cy="16" r="14.5" strokeWidth="1.8" className="stroke-gold" />
      <circle cx="16" cy="16" r="6.6" strokeWidth="1.8" className="stroke-gold" />
    </svg>
  );
}
