import { ScreenSection } from '@/components/layout/screen-section';
import { GRADE_LABELS } from '@/features/fortune/fortune-view';
import type { DecadeLine, LimitReading, ZiweiFlow } from '@/features/ziwei/ziwei-limits-view';
import { cn } from '@/lib/utils';

/** 열 해나 한 해의 풀이 */
function FlowCard(props: { kind: 'decade' | 'year'; heading: string; reading: LimitReading }) {
  const { kind, heading, reading } = props;
  return (
    <div className="space-y-1" data-ziwei-flow={kind}>
      <p className="text-sm text-muted-foreground">{heading}</p>
      <h3 className="flex flex-wrap items-baseline justify-between gap-x-3 text-lg font-semibold">
        <span>{reading.title}</span>
        <span className="font-display text-primary">{GRADE_LABELS[reading.grade]}</span>
      </h3>
      <p className="text-sm text-muted-foreground">{reading.label}</p>
      <p>{reading.text}</p>
    </div>
  );
}

/** 열 해마다의 차례 */
function DecadeList({ decades }: { decades: readonly DecadeLine[] }) {
  return (
    <ol className="divide-y border-y text-sm" data-ziwei-decades>
      {decades.map(({ ages, years, title, grade, isNow }) => (
        <li
          key={ages}
          className={cn(
            'grid grid-cols-[5rem_1fr_auto] items-baseline gap-x-3 px-1 py-2.5 md:grid-cols-[6rem_1fr_9rem_2.5rem]',
            isNow && 'bg-secondary font-semibold',
          )}
          aria-current={isNow ? 'true' : undefined}
        >
          <span className="tabular-nums">{ages}</span>
          <span>
            {title}
            {isNow && <span className="ml-1 text-primary"> 지금</span>}
          </span>
          <span className="col-start-2 row-start-2 text-muted-foreground tabular-nums md:col-start-3 md:row-start-1 md:text-right">
            {years}
          </span>
          <span className="col-start-3 row-start-1 text-right md:col-start-4">
            {GRADE_LABELS[grade]}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** 해마다의 이름표. 첫째가 올해다 */
const YEAR_HEADINGS = ['올해', '다음 해'] as const;

/** 때의 흐름: 지금의 열 해, 올해와 다음 해, 열 해마다의 차례 (T14.6, FR-ZW-09) */
export function FlowSection({ flow }: { flow: ZiweiFlow }) {
  const { now, firstAge, years, decades } = flow;
  return (
    <ScreenSection titleId="ziwei-flow-title" title="때의 흐름" wide>
      <div className="space-y-7">
        <div className="grid gap-x-12 gap-y-7 md:grid-cols-2">
          {now === null ? (
            <p>첫 열 해는 {firstAge}세에 시작해요. 그때까지는 해마다의 흐름만 봐요.</p>
          ) : (
            <FlowCard kind="decade" heading="지금의 열 해" reading={now} />
          )}
          <div className="space-y-7">
            {years.map((reading, index) => (
              <FlowCard
                key={reading.label}
                kind="year"
                heading={YEAR_HEADINGS[index] ?? ''}
                reading={reading}
              />
            ))}
          </div>
        </div>
        <DecadeList decades={decades} />
        <p className="text-xs text-muted-foreground">
          나이는 태어난 해를 한 살로 세고, 해는 음력 설에 바뀌어요.
        </p>
      </div>
    </ScreenSection>
  );
}
