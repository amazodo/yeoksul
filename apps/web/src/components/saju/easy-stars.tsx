import { ScreenSection } from '@/components/layout/screen-section';
import type { EasyStar } from '@/features/saju/easy-stars';
import { EASY_SECTION_GUIDES } from '@/features/saju/section-guides';

import { SectionGuide } from './section-guide';

/** 쉬운 모드의 타고난 별 (T20.1). 별이 없는 사주는 이 칸이 없다 */
export function EasyStars({ stars }: { stars: readonly EasyStar[] }) {
  return (
    <ScreenSection
      titleId="sinsal-title"
      title="타고난 별"
      note={<SectionGuide>{EASY_SECTION_GUIDES.stars}</SectionGuide>}
    >
      <ul className="divide-y divide-primary/20">
        {stars.map(({ id, name, headline, text, where }) => (
          <li key={id} className="space-y-1 py-4 first:pt-0 last:pb-0" data-star={id}>
            <p className="text-lg leading-snug font-semibold text-primary">{headline}</p>
            <p className="text-sm text-muted-foreground">
              {name} · {where}
            </p>
            <p className="text-pretty">{text}</p>
          </li>
        ))}
      </ul>
    </ScreenSection>
  );
}
