import type { SeunYearRange } from '@/features/saju/use-luck-timeline';

/** 세운 연도 고르기 (native select: 모바일에서 휠 목록) */
export function SeunYearSelect(props: {
  range: SeunYearRange;
  selected: number;
  onSelect: (year: number) => void;
}) {
  const { range, selected, onSelect } = props;
  const years = Array.from({ length: range.last - range.first + 1 }, (_, i) => range.first + i);
  return (
    <label className="flex items-center gap-2 text-sm">
      <span>보고 싶은 해</span>
      <select
        value={selected}
        onChange={(event) => {
          onSelect(Number(event.target.value));
        }}
        className="rounded-md border border-input bg-card px-2.5 py-1.5 text-base touch:min-h-11"
      >
        {years.map((year) => (
          <option key={year} value={year}>
            {year}년
          </option>
        ))}
      </select>
    </label>
  );
}

/** 고른 해의 주제별 풀이로 가는 줄. 고른 해는 그 풀이에도 반영된다 (T6.2) */
export function SeunLink() {
  return (
    <a
      href="#interpretation-year"
      className="tap-area inline-block text-sm underline underline-offset-2"
    >
      고른 해의 풀이 보기
    </a>
  );
}
