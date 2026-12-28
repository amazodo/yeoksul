import { Remedy } from '@/components/fortune/remedy';
import type { PlainRow, PlainYongsin } from '@/features/saju/yongsin-plain';

/** 한 줄: 왼쪽에 이름과 값, 오른쪽에 풀어 쓴 말 */
function Row({ row }: { row: PlainRow }) {
  return (
    <div
      className="gap-x-6 py-4 first:pt-0 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)]"
      data-yongsin-row={row.id}
    >
      <dt>
        <span className="block text-sm text-muted-foreground">{row.label}</span>
        <span className="text-xl font-semibold text-primary">{row.value}</span>
      </dt>
      <dd className="mt-1 text-pretty sm:mt-0 sm:pt-1">{row.text}</dd>
    </div>
  );
}

/** 강약과 용신을 쉬운 말로 (T17.1): 내 힘, 도움이 되는 기운, 조심할 기운, 계절에 맞는 기운 */
export function YongsinPlain({ plain }: { plain: PlainYongsin }) {
  return (
    <div className="max-w-3xl space-y-2">
      <dl className="divide-y divide-primary/20" data-yongsin-plain>
        {plain.rows.map((row) => (
          <Row key={row.id} row={row} />
        ))}
      </dl>
      {plain.tip !== null && <Remedy text={plain.tip} />}
    </div>
  );
}
