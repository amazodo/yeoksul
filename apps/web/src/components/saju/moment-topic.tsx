import { Remedy } from '@/components/fortune/remedy';
import type { MomentReading } from '@/features/saju/moment-luck';
import { ganjiText } from '@/features/saju/luck-labels';
import type { ViewMode } from '@/stores/view-mode-store';

import { AreaList, ReadingLead } from './reading-texts';

/** 풀이의 제목 id (운의 흐름의 '풀이 보기'가 여기로 온다) */
export function momentHeadingId(span: MomentReading['span']): string {
  return `moment-${span}`;
}

/** 오늘의 운 또는 이번 달의 운 (T17.2): 날짜, 한마디, 풀이, 해 볼 일. 간지는 전문가 모드만 적는다 (T20.1) */
export function MomentTopic({ reading, mode }: { reading: MomentReading; mode: ViewMode }) {
  const { span, title, period, ganji, ganjiName, headline, paragraphs, areas, tip } = reading;
  return (
    <article aria-labelledby={momentHeadingId(span)} className="space-y-2" data-moment={span}>
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3 id={momentHeadingId(span)} className="text-lg font-semibold">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground">
          {period}
          {mode === 'expert' && (
            <>
              {' '}
              · <span className="font-hanja">{ganjiText(ganji)}</span> {ganjiName}
            </>
          )}
        </p>
      </div>
      <ReadingLead headline={headline} paragraphs={paragraphs} easy={mode === 'easy'} />
      <AreaList areas={areas} />
      <Remedy text={tip} />
    </article>
  );
}
