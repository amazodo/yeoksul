import type { LuckTexts } from '@/features/saju/moment-luck';
import { readableParagraphs } from '@/features/saju/readable';

/** 풀이의 한마디와 문단 (오늘·이번 달의 운 T17.2, 주제의 기본 풀이 T17.5). 쉬운 모드는 문단을 짧게 나눈다 (T20.1) */
export function ReadingLead(
  props: Pick<LuckTexts, 'headline' | 'paragraphs'> & { readonly easy: boolean },
) {
  const { headline, easy } = props;
  const paragraphs = easy ? props.paragraphs.flatMap(readableParagraphs) : props.paragraphs;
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

/** 나눠 본 줄: 한 달이나 한 해의 일·돈·사람, 적성·직업의 맞는 일·지치는 일·옮길 때. 이름 칸은 가장 긴 이름에 맞춘다 */
export function AreaList({ areas }: Pick<LuckTexts, 'areas'>) {
  if (areas.length === 0) return null;
  return (
    <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1.5" data-areas>
      {areas.map((item) => (
        <div key={item.area} className="contents">
          <dt className="font-semibold text-primary">{item.label}</dt>
          <dd className="text-pretty">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
