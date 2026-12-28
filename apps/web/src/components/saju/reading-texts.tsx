import type { LuckTexts } from '@/features/saju/moment-luck';

/** 풀이의 한마디와 문단 (오늘·이번 달의 운 T17.2, 주제의 기본 풀이 T17.5) */
export function ReadingLead({ headline, paragraphs }: Pick<LuckTexts, 'headline' | 'paragraphs'>) {
  return (
    <>
      <p className="text-xl leading-snug font-semibold text-pretty text-primary" data-headline>
        {headline}
      </p>
      {paragraphs.map((text) => (
        <p key={text} className="text-pretty">
          {text}
        </p>
      ))}
    </>
  );
}

/** 한 달이나 한 해의 일·돈·사람 */
export function AreaList({ areas }: Pick<LuckTexts, 'areas'>) {
  if (areas.length === 0) return null;
  return (
    <dl className="space-y-1.5" data-areas>
      {areas.map((item) => (
        <div key={item.area} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-2">
          <dt className="font-semibold text-primary">{item.label}</dt>
          <dd className="text-pretty">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
