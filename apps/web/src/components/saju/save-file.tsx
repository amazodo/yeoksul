'use client';

import { useState } from 'react';

import { ScreenSection } from '@/components/layout/screen-section';
import { Button } from '@/components/ui/button';
import type { SajuTextSource } from '@/features/saju-file/saju-text-parts';
import { sajuFileNameOf, sajuTextOf } from '@/features/saju-file/saju-text';
import { copyText, saveTextFile } from '@/features/saju-file/save-text';
import { SECTION_GUIDES } from '@/features/saju/section-guides';

import { SectionGuide } from './section-guide';

/** 단추를 누른 뒤의 안내 */
const DONE_TEXTS = {
  saved:
    "파일을 저장했어요. 카카오톡 같은 앱 안에서 열어 저장되지 않으면, 맨 아래의 '글 복사하기'를 쓰세요.",
  copied: '글을 복사했어요. 쓰는 AI의 대화창에 붙여 넣으세요.',
  blocked: '브라우저가 복사를 막았어요. 내려받기를 써 주세요.',
} as const;
type Done = keyof typeof DONE_TEXTS;

/** 누른 뒤의 안내 (화면 낭독기도 읽는다) */
function DoneNote({ done }: { done: Done | null }) {
  return (
    <p role="status" className="text-sm empty:hidden" data-save-done={done ?? undefined}>
      {done === null ? '' : DONE_TEXTS[done]}
    </p>
  );
}

/** 지금 화면의 풀이를 파일로 저장한다 */
function save(source: SajuTextSource): Done {
  saveTextFile(sajuFileNameOf(source), sajuTextOf(source));
  return 'saved';
}

/** 화면 머리의 내려받기 단추 (T17.3) */
export function SaveAtTop({ source }: { source: SajuTextSource }) {
  const [done, setDone] = useState<Done | null>(null);
  return (
    <div className="space-y-2 pt-1" data-save="top">
      <Button
        type="button"
        className="border border-gold bg-transparent text-band-foreground hover:bg-band-raised"
        onClick={() => {
          setDone(save(source));
        }}
      >
        풀이 내려받기
      </Button>
      <DoneNote done={done} />
    </div>
  );
}

/** 파일로 내려받기와 글 복사하기 단추, 누른 뒤의 안내 */
function SaveActions({ source }: { source: SajuTextSource }) {
  const [done, setDone] = useState<Done | null>(null);
  const copy = async () => {
    setDone((await copyText(sajuTextOf(source))) ? 'copied' : 'blocked');
  };
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          onClick={() => {
            setDone(save(source));
          }}
        >
          파일로 내려받기
        </Button>
        <Button type="button" variant="outline" onClick={() => void copy()}>
          글 복사하기
        </Button>
      </div>
      <DoneNote done={done} />
    </>
  );
}

/** 맨 아래의 내려받기 칸: 파일로 저장하거나 글을 복사한다 (T17.3) */
export function SaveSection({ source }: { source: SajuTextSource }) {
  return (
    <ScreenSection
      titleId="save-title"
      title="풀이 내려받기"
      note={<SectionGuide>{SECTION_GUIDES.save}</SectionGuide>}
      data-save="bottom"
    >
      <div className="space-y-3">
        <SaveActions source={source} />
        <p className="text-sm text-muted-foreground">
          생년월일시와 태어난 곳은 넣지 않아요. 다만 여덟 글자로 태어난 때를 짐작할 수 있으니,
          여럿이 보는 곳에는 올리지 마세요.
        </p>
      </div>
    </ScreenSection>
  );
}
