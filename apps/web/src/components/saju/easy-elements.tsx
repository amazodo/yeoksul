import type { FourPillars } from '@yeoksul/engine';

import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { elementCounts } from '@/features/saju/chart';
import { elementBalanceText } from '@/features/saju/easy-chart';
import type { ElementBar } from '@/features/saju/element-view';
import { plainElementName } from '@/features/saju/labels';
import { EASY_SECTION_GUIDES } from '@/features/saju/section-guides';

import { ElementBarRow } from './element-bars';
import { SectionGuide } from './section-guide';

/** 막대 다섯: 나무·불·흙·쇠·물과 개수 */
function easyBarsOf(pillars: FourPillars): ElementBar[] {
  return elementCounts(pillars).map(({ element, count }) => {
    const label = plainElementName(element);
    const text = `${String(count)}개`;
    return { element, label, main: count, extra: 0, text, description: `${label} ${text}` };
  });
}

/** 쉬운 모드의 다섯 기운 (T20.1): 무엇이 많고 적은지 한 문장과 막대. 지장간을 넣은 보기는 전문가 모드에 있다 */
export function EasyElements({ pillars }: { pillars: FourPillars }) {
  const bars = easyBarsOf(pillars);
  const total = bars.reduce((sum, bar) => sum + bar.main, 0);
  return (
    <figure className="space-y-3 md:space-y-6" data-elements>
      <figcaption className="space-y-2">
        <h2 id="element-title" className={PAGE_TITLE_CLASS}>
          내 안의 다섯 기운
        </h2>
        <p className="text-lg leading-snug font-semibold text-pretty text-primary">
          {elementBalanceText(pillars)}
        </p>
        <SectionGuide>{EASY_SECTION_GUIDES.elements}</SectionGuide>
      </figcaption>
      <ul className="space-y-2 md:space-y-4">
        {bars.map((bar) => (
          <ElementBarRow key={bar.element} bar={bar} total={total} />
        ))}
      </ul>
    </figure>
  );
}
