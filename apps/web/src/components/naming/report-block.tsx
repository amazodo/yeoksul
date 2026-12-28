import type { ReactNode } from 'react';

/** 제목이 붙은 풀이 한 칸 */
export function ReportBlock(props: { id: string; title: string; children: ReactNode }) {
  const titleId = `name-${props.id}-title`;
  return (
    <section aria-labelledby={titleId} className="space-y-2" data-name-block={props.id}>
      <h2 id={titleId} className="text-base font-semibold">
        {props.title}
      </h2>
      {props.children}
    </section>
  );
}
