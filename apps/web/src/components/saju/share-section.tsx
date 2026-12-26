'use client';

import type { BirthInput, CalculationResult, ChartAnalysis } from '@yeoksul/engine';
import { useEffect, useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { shareCardOf, type ShareCard } from '@/features/share/share-card';
import {
  canShareFile,
  renderShareImage,
  SHARE_FILE_NAME,
  ShareImageError,
  shareFile,
  shareFileOf,
  type ShareFailure,
} from '@/features/share/share-image';

/** 만든 이미지: 어떤 내용으로 만들었는지(key)와 파일·미리보기 주소 */
interface MadeImage {
  readonly key: string;
  readonly file: File;
  readonly url: string;
  readonly canShare: boolean;
}

/** 이미지 칸 상태 (화면 data-share, e2e가 본다) */
type ShareState = 'idle' | 'making' | 'ready' | 'error';

/** 실패 까닭 (화면 data-share-error와 안내 글) */
type MakeFailure = ShareFailure | 'other';

/** 실패 안내에 붙이는 까닭: 실기기에서 어느 단계인지 알 수 있게 (T6.7) */
const FAILURE_TEXT: Record<MakeFailure, string> = {
  canvas: '캔버스를 쓸 수 없음',
  draw: '그리기 오류',
  png: 'PNG 만들기 실패',
  other: '알 수 없는 오류',
};

/** 이미지 만들기 상태와 동작. 내용(생년월일시 넣기 포함)이 바뀌면 옛 이미지는 쓰지 않는다 */
function useShareImage(card: ShareCard) {
  const key = JSON.stringify(card);
  const [made, setMade] = useState<MadeImage | null>(null);
  const [state, setState] = useState<ShareState>('idle');
  const [failure, setFailure] = useState<MakeFailure>('other');
  useEffect(() => {
    if (made === null) return;
    return () => {
      URL.revokeObjectURL(made.url);
    };
  }, [made]);
  const make = async () => {
    setState('making');
    try {
      const file = shareFileOf(await renderShareImage(card));
      setMade({ key, file, url: URL.createObjectURL(file), canShare: canShareFile(file) });
      setState('ready');
    } catch (error) {
      setFailure(error instanceof ShareImageError ? error.reason : 'other');
      setState('error');
    }
  };
  const current = made !== null && made.key === key ? made : null;
  const shown = current === null && state === 'ready' ? 'idle' : state;
  return { image: current, state: shown, failure, make };
}

/** 생년월일시 넣기 고르기 (기본 꺼짐, NFR-PRIV-01) */
function BirthToggle(props: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        className="size-4 accent-primary"
        checked={props.checked}
        onChange={(event) => {
          props.onChange(event.target.checked);
        }}
      />
      생년월일시·성별·출생지 넣기
    </label>
  );
}

/** 공유(되는 기기만)·저장 단추 */
function ShareActions({ image }: { image: MadeImage }) {
  const [shareFailed, setShareFailed] = useState(false);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {image.canShare && (
          <Button
            type="button"
            onClick={() => {
              shareFile(image.file).catch(() => {
                setShareFailed(true);
              });
            }}
          >
            공유하기
          </Button>
        )}
        <Button asChild variant="outline">
          <a href={image.url} download={SHARE_FILE_NAME}>
            저장하기
          </a>
        </Button>
      </div>
      {shareFailed && (
        <p className="text-xs text-destructive">공유하지 못했어요. 저장한 뒤 직접 보내 주세요.</p>
      )}
    </>
  );
}

/** 미리보기와 공유·저장 단추 */
function ImagePreview({ image, includeBirth }: { image: MadeImage; includeBirth: boolean }) {
  return (
    <figure className="space-y-2">
      {/* 브라우저에서 만든 blob 주소라 next/image를 쓰지 않는다 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.url}
        alt={`결과 이미지 미리보기: 원국표, 오행 분포, 요약${includeBirth ? ', 생년월일시·출생지' : ''}`}
        className="w-full max-w-sm rounded border"
        data-include-birth={includeBirth ? 'true' : 'false'}
      />
      <ShareActions image={image} />
    </figure>
  );
}

/** 이미지 만들기 단추와 실패 안내 (까닭을 짧게 붙인다) */
function MakeButton(props: { state: ShareState; failure: MakeFailure; onMake: () => void }) {
  const { state, failure, onMake } = props;
  return (
    <>
      <Button type="button" variant="outline" disabled={state === 'making'} onClick={onMake}>
        {state === 'making' ? '이미지 만드는 중…' : '이미지 만들기'}
      </Button>
      {state === 'error' && (
        <p className="text-xs text-destructive">
          이미지를 만들지 못했어요. 다시 눌러 주세요. ({FAILURE_TEXT[failure]})
        </p>
      )}
    </>
  );
}

/** 칸 제목과 안내 */
function ShareHeader() {
  return (
    <>
      <h2 id="share-title" className="font-semibold">
        결과 이미지
      </h2>
      <p className="text-xs leading-relaxed text-muted-foreground">
        원국표·오행 분포·요약을 이미지로 만들어요. 이미지는 이 기기에서만 만들고 서버로 보내지
        않아요. 생년월일시·성별·출생지는 고를 때만 넣어요.
      </p>
    </>
  );
}

/**
 * 결과 이미지 (T6.3, FR-SHARE-01): 원국표·오행 분포·요약을 이미지로 만들어 공유하거나 저장한다.
 * 생년월일시·출생지는 고를 때만 넣고, 이미지는 이 기기에서만 만든다 (NFR-PRIV-01·02).
 * 공유는 미리보기 뒤에 단추로 연다 (클릭 바로 다음에만 공유 시트를 여는 브라우저가 있다).
 */
export function ShareSection(props: {
  input: BirthInput;
  result: CalculationResult;
  analysis: ChartAnalysis;
}) {
  const { input, result, analysis } = props;
  const [includeBirth, setIncludeBirth] = useState(false);
  const card = useMemo(
    () => shareCardOf(input, result, analysis, { includeBirth }),
    [input, result, analysis, includeBirth],
  );
  const { image, state, failure, make } = useShareImage(card);
  return (
    <section
      aria-labelledby="share-title"
      className="space-y-3"
      data-share={state}
      data-share-error={state === 'error' ? failure : undefined}
    >
      <ShareHeader />
      <BirthToggle checked={includeBirth} onChange={setIncludeBirth} />
      <MakeButton state={state} failure={failure} onMake={() => void make()} />
      {image !== null && <ImagePreview image={image} includeBirth={includeBirth} />}
    </section>
  );
}
