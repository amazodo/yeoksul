import { PAGE_TITLE_CLASS, ScreenSection } from '@/components/layout/screen-section';
import type { HouseSeasons, SeasonSide } from '@/features/house/house-seasons';

/** 쪽마다의 풀이 줄들 */
function SideList({
  id,
  title,
  sides,
}: {
  id: string;
  title: string;
  sides: readonly SeasonSide[];
}) {
  if (sides.length === 0) return null;
  return (
    <div className="space-y-2" data-season-sides={id}>
      <h3 className={PAGE_TITLE_CLASS}>{title}</h3>
      <ul className="divide-y border-y">
        {sides.map(({ side, text }) => (
          <li key={side} className="space-y-0.5 py-2.5">
            <span className="font-semibold">{side}</span>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 올해와 이번 달의 쪽 (T15.4, FR-HS-11). 답을 고르지 않아도 보인다 */
export function SeasonSidesView({ seasons }: { seasons: HouseSeasons }) {
  const { year, good, quiet, month } = seasons;
  return (
    <ScreenSection titleId="house-season-title" title="올해와 이번 달" data-house-seasons>
      <div className="space-y-6">
        <p>{month}</p>
        <SideList id="good" title={`${String(year)}년에 반기는 쪽`} sides={good} />
        <SideList id="quiet" title={`${String(year)}년에 조용히 두는 쪽`} sides={quiet} />
      </div>
    </ScreenSection>
  );
}
