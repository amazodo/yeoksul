import type { GlossaryEntry } from '@yeoksul/knowledge';

import { citationLabel, glossaryEntry, withoutSourceTalk } from '@/features/saju/glossary';
import type { TermUse } from '@/features/saju/reading';
import { FEATURES } from '@/lib/feature-flags';

import { EvidenceOnly } from './evidence-only';

/** 전문가 설명. 출처(자료 ID)는 숨겨 둔다 (T17.1) */
function ExpertNote({ entry }: { entry: GlossaryEntry }) {
  const text = FEATURES.evidence ? entry.expert : withoutSourceTalk(entry.expert);
  if (text === '') return null;
  return (
    <div className="space-y-1 pt-1 text-xs leading-relaxed text-muted-foreground">
      <p>{text}</p>
      <EvidenceOnly>
        <p>근거: {entry.sources.map(citationLabel).join(' · ')}</p>
      </EvidenceOnly>
    </div>
  );
}

/** 용어의 이름과 한자, 원국에서의 자리 */
function TermHead({ entry, use }: { entry: GlossaryEntry; use: TermUse }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 self-start">
      <span className="font-semibold">{entry.term}</span>
      {entry.hanja !== undefined && (
        <span className="font-hanja text-sm text-muted-foreground">{entry.hanja}</span>
      )}
      <span className="text-xs text-muted-foreground sm:basis-full">{use.where.join(', ')}</span>
      {use.notice !== undefined && (
        <EvidenceOnly>
          <span className="rounded border border-dashed px-1 text-xs text-muted-foreground">
            {use.notice}
          </span>
        </EvidenceOnly>
      )}
    </p>
  );
}

/** 용어 하나의 풀이 (전문가 모드): 이름, 원국에서의 자리, 쉬운 설명과 전문가 설명 */
export function TermNote({ use }: { use: TermUse }) {
  const entry = glossaryEntry(use.glossaryId);
  return (
    <li className="border-t py-3 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6 sm:py-4">
      <TermHead entry={entry} use={use} />
      <div className="mt-1 space-y-1 sm:mt-0">
        <p className="leading-relaxed">{entry.easy}</p>
        <ExpertNote entry={entry} />
      </div>
    </li>
  );
}

/** 제목이 붙은 용어 풀이 묶음 */
export function TermGroup({ title, uses }: { title: string; uses: readonly TermUse[] }) {
  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="border-b">
        {uses.map((use) => (
          <TermNote key={use.glossaryId} use={use} />
        ))}
      </ul>
    </div>
  );
}
