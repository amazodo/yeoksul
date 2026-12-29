import type { NamePoints } from '@/features/naming/name-points';

/** 좋은 점이 없을 때와 아쉬운 점이 없을 때 */
const NO_LACK = '뚜렷하게 아쉬운 점은 없어요.';

/** 이름의 좋은 점과 아쉬운 점 (T18.8). 이름 풀이와 담아 둔 이름이 함께 쓴다 */
export function NamePointList({ points }: { points: NamePoints }) {
  const { goods, lacks } = points;
  const rows = [
    ...(goods.length === 0 ? [] : [{ label: '좋은 점', texts: goods.map(({ text }) => text) }]),
    { label: '아쉬운 점', texts: lacks.length === 0 ? [NO_LACK] : lacks.map(({ text }) => text) },
  ];
  return (
    <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1.5" data-name-points>
      {rows.map(({ label, texts }) => (
        <div key={label} className="contents">
          <dt className="font-semibold text-primary">{label}</dt>
          <dd className="text-pretty">{texts.join(' ')}</dd>
        </div>
      ))}
    </dl>
  );
}
