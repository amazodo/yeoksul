import type { NamePeople } from '@yeoksul/engine';
import type { SoundElementVariant } from '@yeoksul/knowledge';
import { useState } from 'react';

import { ScreenSection } from '@/components/layout/screen-section';
import { OpenedText } from '@/components/share/opened-text';
import { Button } from '@/components/ui/button';
import { GRADE_LABELS } from '@/features/fortune/fortune-view';
import {
  SHORTLIST_LIMIT,
  shortlistOf,
  shortlistTextOf,
  type KeptName,
  type KeptNameView,
} from '@/features/naming/name-shortlist';
import { sendText, type SendResult } from '@/features/share/send-text';
import { useNameShortlistStore } from '@/stores/name-shortlist-store';

import { NamePointList } from './name-points';

/** 칸 제목의 id. 추천과 풀이에서 여기로 온다 */
export const SHORTLIST_TITLE_ID = 'name-shortlist-title';

/** 보낸 뒤의 안내 */
const SEND_NOTES: Readonly<Record<SendResult, string>> = {
  shared: '',
  cancelled: '',
  copied: '글을 복사했어요. 대화방에 붙여 넣어 보내세요.',
  blocked: '복사가 막혀 있어 글을 아래에 펼쳤어요. 글 상자를 눌러 모두 선택한 뒤 복사하세요.',
};
interface ShortlistProps {
  readonly people: NamePeople;
  readonly method: SoundElementVariant;
  /** 담아 둔 이름의 풀이를 연다 */
  readonly onOpen: (kept: KeptName) => void;
}

interface KeptItemProps {
  readonly view: KeptNameView;
  readonly onOpen: ShortlistProps['onOpen'];
}

/** 한 줄의 작은 단추 */
function KeptButton(props: { text: string; label: string; onClick: () => void }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-label={props.label}
      onClick={props.onClick}
    >
      {props.text}
    </Button>
  );
}

/** 풀이 보기와 빼기 */
function KeptButtons({ view: { key, kept, title }, onOpen }: KeptItemProps) {
  const drop = useNameShortlistStore((state) => state.drop);
  return (
    <div className="flex flex-wrap gap-2 pt-1">
      <KeptButton
        text="풀이 보기"
        label={`담아 둔 ${title} 풀이 보기`}
        onClick={() => {
          onOpen(kept);
        }}
      />
      <KeptButton
        text="빼기"
        label={`${title} 빼기`}
        onClick={() => {
          drop(key);
        }}
      />
    </div>
  );
}

/** 담아 둔 이름 하나 */
function KeptItem(props: KeptItemProps) {
  const { kept, title, meaning, points, result } = props.view;
  return (
    <li
      className="space-y-1.5 border-t py-5"
      data-kept={`${kept.entry.surname}${kept.entry.givenName}`}
    >
      <p className="flex flex-wrap items-baseline justify-between gap-x-2">
        <span className="font-hanja text-2xl text-primary">{title}</span>
        <span className="font-display text-lg font-bold text-primary">
          {result.score}점 {GRADE_LABELS[result.grade]}
        </span>
      </p>
      {meaning !== null && <p className="text-sm text-muted-foreground">{meaning}</p>}
      <NamePointList points={points} />
      <KeptButtons {...props} />
    </li>
  );
}

/** 보내기와 모두 빼기. 공유 시트가 없으면 글을 복사하고, 복사도 막히면 글을 펼친다 */
function ShortlistActions({ views }: { views: readonly KeptNameView[] }) {
  const clear = useNameShortlistStore((state) => state.clear);
  const [result, setResult] = useState<SendResult | null>(null);
  const text = shortlistTextOf(views);
  const send = async () => {
    setResult(await sendText('이름 후보', text));
  };
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => void send()}>
          이름 후보 보내기
        </Button>
        <Button type="button" variant="outline" onClick={clear}>
          모두 빼기
        </Button>
      </div>
      <p role="status" className="text-sm empty:hidden" data-send-result={result ?? undefined}>
        {result === null ? '' : SEND_NOTES[result]}
      </p>
      {result === 'blocked' && <OpenedText label="보낼 글" text={text} />}
    </div>
  );
}

/** 담아 둔 이름 (T18.8, FR-NM-16): 점수가 높은 차례로 견주고 보낸다. 담은 것이 없으면 칸도 없다 */
export function NameShortlist({ people, method, onOpen }: ShortlistProps) {
  const names = useNameShortlistStore((state) => state.names);
  if (names.length === 0) return null;
  const views = shortlistOf(names, people, method);
  const hasPeople = people.owner !== null || people.parents.length > 0;
  return (
    <ScreenSection
      titleId={SHORTLIST_TITLE_ID}
      title="담아 둔 이름"
      note={`이름과 한자만 이 기기에 남아요. ${String(SHORTLIST_LIMIT)}개까지 담을 수 있어요.`}
      wide
      data-name-shortlist
    >
      <div className="space-y-4">
        <p className="max-w-2xl">
          {hasPeople && '지금 넣은 사주와 부모님에 맞춰 '}점수가 높은 차례로 견주었어요. 소리 내어
          불러 보며 골라 보세요.
        </p>
        <ul className="grid gap-x-12 border-b lg:grid-cols-2">
          {views.map((view) => (
            <KeptItem key={view.key} view={view} onOpen={onOpen} />
          ))}
        </ul>
        <ShortlistActions views={views} />
      </div>
    </ScreenSection>
  );
}
