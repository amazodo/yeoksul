import type { ReactNode } from 'react';

import { ScreenSection } from '@/components/layout/screen-section';

/** 제목이 붙은 풀이 한 칸 */
export function ReportBlock(props: { id: string; title: string; children: ReactNode }) {
  return (
    <ScreenSection
      titleId={`name-${props.id}-title`}
      title={props.title}
      data-name-block={props.id}
    >
      <div className="space-y-3">{props.children}</div>
    </ScreenSection>
  );
}
