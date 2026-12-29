import type { NameWho } from '@yeoksul/knowledge';
import { useState } from 'react';

import { ScreenSection } from '@/components/layout/screen-section';
import { SettingChoices } from '@/components/saju/settings-choices';
import { Button } from '@/components/ui/button';
import { GRADE_LABELS } from '@/features/fortune/fortune-view';
import {
  TRAIT_CHOICES,
  WHO_CHOICES,
  type CandidateView,
  type TraitChoice,
} from '@/features/naming/name-candidates';
import type { KeptName } from '@/features/naming/name-shortlist';

import { KeepButton } from './keep-button';

/** 처음에 보이는 후보의 수와 '더 보기'로 더하는 수. 바람 하나의 후보는 한 번에 다 보인다 */
const FIRST_COUNT = 5;
const MORE_COUNT = 30;

/** 칸 제목의 id. 이름 판 아래의 '이름 추천으로'가 여기로 온다 */
export const CANDIDATES_TITLE_ID = 'name-candidates-title';

/** 고른 바람과 사람 */
export interface CandidateFilter {
  readonly trait: TraitChoice;
  readonly who: NameWho;
}

interface PickProps {
  readonly surname: string;
  /** 성의 한자 (담아 둘 때 함께 남긴다) */
  readonly surnameHanja: readonly string[];
  readonly onPick: (candidate: CandidateView) => void;
}

/** 후보의 이름과 점수 한 줄 */
function CandidateTitle({ surname, candidate }: { surname: string; candidate: CandidateView }) {
  const { name, shownHanja, result } = candidate;
  return (
    <p className="flex flex-wrap items-baseline justify-between gap-x-2">
      <span>
        <span className="font-hanja text-2xl text-primary">{`${surname}${name}`}</span>{' '}
        <span className="font-hanja text-lg text-muted-foreground">{shownHanja}</span>
      </span>
      <span className="font-display text-lg font-bold text-primary">
        {result.score}점 {GRADE_LABELS[result.grade]}
      </span>
    </p>
  );
}

/** 후보에 붙이는 좋은 점의 수 */
const POINT_COUNT = 2;

/** 이 이름의 좋은 점. 필요한 기운을 담았다는 말은 바로 위에 따로 있어 뺀다 */
function goodPointsOf({ points, carries }: CandidateView): string {
  return points.goods
    .filter(({ part }) => carries === null || part !== 'need')
    .slice(0, POINT_COUNT)
    .map(({ text }) => text)
    .join(' ');
}

/** 담아 둘 이름으로 */
function keptOf({ surname, surnameHanja }: PickProps, { name, hanja }: CandidateView): KeptName {
  return {
    entry: { surname, givenName: name },
    choice: [...surnameHanja, ...Array.from(hanja)],
  };
}

/** 이름 후보 하나 */
function CandidateItem(props: PickProps & { candidate: CandidateView }) {
  const { surname, candidate, onPick } = props;
  return (
    <li className="space-y-1.5 border-t py-5" data-candidate={candidate.name}>
      <CandidateTitle surname={surname} candidate={candidate} />
      <p>{candidate.wish}</p>
      {candidate.carries !== null && <p data-carries>{candidate.carries}</p>}
      <p>{goodPointsOf(candidate)}</p>
      <p className="text-sm text-muted-foreground">{candidate.meaning}</p>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label={`${surname}${candidate.name} 풀이 보기`}
          onClick={() => {
            onPick(candidate);
          }}
        >
          풀이 보기
        </Button>
        <KeepButton kept={keptOf(props, candidate)} />
      </div>
    </li>
  );
}

/** 후보 목록. 처음에는 다섯만 보이고, 누를 때마다 더 보인다 */
function CandidateList(props: PickProps & { candidates: readonly CandidateView[] }) {
  const { candidates, ...pick } = props;
  const [count, setCount] = useState(FIRST_COUNT);
  const shown = candidates.slice(0, count);
  const hidden = candidates.length - shown.length;
  return (
    <>
      <ul className="grid gap-x-12 border-b lg:grid-cols-2">
        {shown.map((candidate) => (
          <CandidateItem
            key={`${candidate.name}${candidate.hanja}`}
            candidate={candidate}
            {...pick}
          />
        ))}
      </ul>
      {hidden > 0 && (
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setCount(count + MORE_COUNT);
          }}
        >
          {Math.min(hidden, MORE_COUNT)}개 더 보기
        </Button>
      )}
    </>
  );
}

/** 바람과 사람 고르기 */
function CandidateFilters(props: {
  filter: CandidateFilter;
  onFilter: (filter: CandidateFilter) => void;
}) {
  const { filter, onFilter } = props;
  return (
    <div className="space-y-2">
      <SettingChoices
        name="name-trait"
        label="이름에 담을 바람"
        choices={TRAIT_CHOICES}
        value={filter.trait}
        onChange={(trait) => {
          onFilter({ ...filter, trait });
        }}
      />
      <SettingChoices
        name="name-who"
        label="누구의 이름인가요"
        choices={WHO_CHOICES}
        value={filter.who}
        onChange={(who) => {
          onFilter({ ...filter, who });
        }}
      />
    </div>
  );
}

/** 바라는 특성마다의 이름 후보 (T11.7, FR-NM-11) */
export function NameCandidates(
  props: PickProps & {
    filter: CandidateFilter;
    /** 어떤 차례로 보이는지 */
    orderText: string;
    candidates: readonly CandidateView[];
    onFilter: (filter: CandidateFilter) => void;
  },
) {
  const { filter, onFilter, orderText, ...list } = props;
  const lead = TRAIT_CHOICES.find((item) => item.value === filter.trait)?.text ?? '';
  return (
    <ScreenSection
      titleId={CANDIDATES_TITLE_ID}
      title="바람을 담은 이름 추천"
      wide
      data-name-candidates={filter.trait}
    >
      <div className="space-y-4">
        <CandidateFilters filter={filter} onFilter={onFilter} />
        <p className="max-w-2xl">
          {lead}이에요. {orderText}
        </p>
        <CandidateList key={`${filter.trait}-${filter.who}`} {...list} />
      </div>
    </ScreenSection>
  );
}
