'use client';

import { useState } from 'react';

import { ScreenSection } from '@/components/layout/screen-section';
import { OpenedText } from '@/components/share/opened-text';
import { Button } from '@/components/ui/button';
import type { SajuTextSource } from '@/features/saju-file/saju-text-parts';
import { sajuFileNameOf, sajuTextOf } from '@/features/saju-file/saju-text';
import { copyText, saveTextFile } from '@/features/saju-file/save-text';
import { SECTION_GUIDES } from '@/features/saju/section-guides';
import { useInAppBrowser } from '@/lib/in-app-browser';
import { cn } from '@/lib/utils';

import { BackToForm } from './no-input';
import { SectionGuide } from './section-guide';

/** 단추를 누른 뒤의 안내 */
const DONE_TEXTS = {
  saved: "내려받기를 시작했어요. 파일이 보이지 않으면 맨 아래의 '글 복사하기'를 쓰세요.",
  copied: '글을 복사했어요. 쓰는 AI의 대화창에 붙여 넣으세요.',
  blocked: '복사가 막혀 있어 글을 아래에 펼쳤어요. 글 상자를 눌러 모두 선택한 뒤 복사하세요.',
} as const;
type Done = keyof typeof DONE_TEXTS;

/** 내려받기와 복사하기, 누른 뒤의 상태 */
function useSave(source: SajuTextSource) {
  const [done, setDone] = useState<Done | null>(null);
  const save = () => {
    saveTextFile(sajuFileNameOf(source), sajuTextOf(source));
    setDone('saved');
  };
  const copy = async () => {
    setDone((await copyText(sajuTextOf(source))) ? 'copied' : 'blocked');
  };
  return { done, save, copy };
}

/** 누른 뒤의 안내 (화면 낭독기도 읽는다). 복사가 막히면 글을 펼쳐 직접 복사하게 한다 */
function DoneNote({ done, source }: { done: Done | null; source: SajuTextSource }) {
  return (
    <>
      <p role="status" className="text-sm empty:hidden" data-save-done={done ?? undefined}>
        {done === null ? '' : DONE_TEXTS[done]}
      </p>
      {done === 'blocked' && <OpenedText label="풀이 글" text={sajuTextOf(source)} />}
    </>
  );
}

/** 남색 판 위의 단추 모양 */
const BAND_BUTTON_CLASS =
  'border border-gold bg-transparent text-band-foreground hover:bg-band-raised hover:text-band-foreground';

/** 화면 머리의 단추 (T17.3): 내려받기와 입력 고치기 (T18.9). 파일을 저장하지 못하는 앱 안에서는 글을 복사한다 */
export function SaveAtTop({ source }: { source: SajuTextSource }) {
  const { done, save, copy } = useSave(source);
  const savable = !useInAppBrowser();
  return (
    <div className="space-y-2 pt-1" data-save="top">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className={BAND_BUTTON_CLASS}
          onClick={savable ? save : () => void copy()}
        >
          {savable ? '풀이 내려받기' : '풀이 글 복사하기'}
        </Button>
        <BackToForm label="입력 고치기" className={cn(BAND_BUTTON_CLASS, 'w-auto')} />
      </div>
      <DoneNote done={done} source={source} />
    </div>
  );
}

/** 파일로 내려받기와 글 복사하기 단추. 앱 안에서는 복사하기만 둔다 */
function SaveActions({ source }: { source: SajuTextSource }) {
  const { done, save, copy } = useSave(source);
  const savable = !useInAppBrowser();
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {savable && (
          <Button type="button" onClick={save}>
            파일로 내려받기
          </Button>
        )}
        <Button type="button" variant={savable ? 'outline' : 'default'} onClick={() => void copy()}>
          글 복사하기
        </Button>
      </div>
      <DoneNote done={done} source={source} />
      {!savable && (
        <p className="text-sm text-muted-foreground" data-in-app>
          파일로 받으려면 크롬이나 사파리에서 열어 주세요. 생년월일시는 다시 넣어야 해요.
        </p>
      )}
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
