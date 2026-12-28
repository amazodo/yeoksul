import { ELEMENT_CELL_CLASS } from '@/components/saju/element-style';
import { elementLabel } from '@/features/saju/labels';
import type {
  FamilyView,
  LabeledText,
  PeopleReport,
  SajuView,
} from '@/features/naming/people-report';
import { cn } from '@/lib/utils';

import { ReportBlock } from './report-block';

/** 타고난 사주: 오행마다의 글자 수와 성향 */
function SajuBlock({ saju }: { saju: SajuView }) {
  return (
    <ReportBlock id="saju" title="타고난 사주">
      <ul className="flex flex-wrap gap-2">
        {saju.chips.map(({ element, label, count }) => (
          <li
            key={element}
            className={cn('rounded-md px-3 py-1 text-sm', ELEMENT_CELL_CLASS[element])}
            data-element-count={element}
          >
            {label} <span className="text-xs">{elementLabel(element)}</span>{' '}
            <span className="font-semibold">{count}</span>
          </li>
        ))}
      </ul>
      {saju.note !== null && <p className="text-xs text-muted-foreground">{saju.note}</p>}
      <p>{saju.text}</p>
    </ReportBlock>
  );
}

/** 사주와 이름: 필요한 기운, 균형, 성향과 울림 */
function MatchBlock({ match }: { match: readonly LabeledText[] }) {
  return (
    <ReportBlock id="match" title="사주와 이름">
      <ul className="space-y-2">
        {match.map(({ label, text }) => (
          <li key={label}>
            <span className="font-semibold">{label}</span>
            <span className="block">{text}</span>
          </li>
        ))}
      </ul>
    </ReportBlock>
  );
}

/** 부모님과 이름 (이름을 넣기 전에는 부모님과 아이) */
function FamilyBlock({ family, hasName }: { family: FamilyView; hasName: boolean }) {
  return (
    <ReportBlock id="family" title={hasName ? '부모님과 이름' : '부모님의 사주'}>
      <ul className="space-y-2">
        {family.parents.map(({ role, title, text }) => (
          <li key={role} data-name-parent={role}>
            <span className="font-semibold">{title}</span>
            <span className="block">{text}</span>
          </li>
        ))}
      </ul>
      {family.scarce !== null && <p data-name-scarce>{family.scarce}</p>}
    </ReportBlock>
  );
}

/** 사주와 부모님을 이름과 묶은 풀이 (T11.9·T11.10). 넣은 사람의 몫만 보인다 */
export function PeopleReading({ report, hasName }: { report: PeopleReport; hasName: boolean }) {
  const { saju, match, family, direction } = report;
  return (
    <>
      {saju !== null && <SajuBlock saju={saju} />}
      {match.length > 0 && <MatchBlock match={match} />}
      {family !== null && <FamilyBlock family={family} hasName={hasName} />}
      {direction !== null && (
        <ReportBlock id="direction" title="이름에 담으면 좋은 기운">
          <p>{direction}</p>
        </ReportBlock>
      )}
    </>
  );
}
