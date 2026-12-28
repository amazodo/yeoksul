import { Remedy } from '@/components/fortune/remedy';
import type { MomentReading } from '@/features/saju/moment-luck';
import { ganjiText } from '@/features/saju/luck-labels';

/** 풀이의 제목 id (운의 흐름의 '풀이 보기'가 여기로 온다) */
export function momentHeadingId(span: MomentReading['span']): string {
  return `moment-${span}`;
}

/** 이번 달의 일·돈·사람 */
function AreaList({ areas }: Pick<MomentReading, 'areas'>) {
  if (areas.length === 0) return null;
  return (
    <dl className="space-y-1.5">
      {areas.map((item) => (
        <div key={item.area} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-2">
          <dt className="font-semibold text-primary">{item.label}</dt>
          <dd className="text-pretty">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** 오늘의 운 또는 이번 달의 운 (T17.2): 날짜와 간지, 한마디, 풀이, 해 볼 일 */
export function MomentTopic({ reading }: { reading: MomentReading }) {
  const { span, title, period, ganji, ganjiName, headline, paragraphs, areas, tip } = reading;
  return (
    <article aria-labelledby={momentHeadingId(span)} className="space-y-2" data-moment={span}>
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3 id={momentHeadingId(span)} className="text-lg font-semibold">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground">
          {period} · <span className="font-hanja">{ganjiText(ganji)}</span> {ganjiName}
        </p>
      </div>
      <p className="text-xl leading-snug font-semibold text-primary">{headline}</p>
      {paragraphs.map((text) => (
        <p key={text} className="text-pretty">
          {text}
        </p>
      ))}
      <AreaList areas={areas} />
      <Remedy text={tip} />
    </article>
  );
}
