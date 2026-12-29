'use client';

import { useEffect, useState, type ReactNode } from 'react';

import { ScreenSection } from '@/components/layout/screen-section';
import { Button } from '@/components/ui/button';
import {
  canShareFile,
  renderShareImage,
  ShareImageError,
  shareFile,
  shareFileOf,
  type ShareFailure,
  type ShareFileInfo,
  type ShareImageSource,
} from '@/features/share/share-image';
import { useInAppBrowser } from '@/lib/in-app-browser';

import { ImageViewer } from './image-viewer';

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

/** 공유하지 못했을 때 대신할 일 */
const SAVE_GUIDES = {
  save: '저장한 뒤 직접 보내 주세요.',
  capture: '크게 본 화면을 캡처해 보내 주세요.',
} as const;

/** 이미지 만들기 상태와 동작. 내용(key, 생년월일시 넣기 포함)이 바뀌면 옛 이미지는 쓰지 않는다 */
function useShareImage(key: string, source: ShareImageSource, info: ShareFileInfo) {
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
      const file = shareFileOf(await renderShareImage(source), info);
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
export function BirthToggle(props: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="tap-area flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        className="size-4 accent-primary"
        checked={props.checked}
        onChange={(event) => {
          props.onChange(event.target.checked);
        }}
      />
      {props.label}
    </label>
  );
}

/** 하지 못한 일의 알림 (누른 단추 아래에 보이고 화면 낭독기도 읽는다) */
function FailureNote({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="text-sm text-destructive">
      {children}
    </p>
  );
}

/** 공유 단추 (되는 기기만). 하지 못하면 onFail */
function ShareButton(props: {
  image: MadeImage;
  title: string;
  onFail: (failed: boolean) => void;
}) {
  const { image, title, onFail } = props;
  if (!image.canShare) return null;
  return (
    <Button
      type="button"
      onClick={() => {
        onFail(false);
        shareFile(image.file, title).catch(() => {
          onFail(true);
        });
      }}
    >
      공유하기
    </Button>
  );
}

/** 공유·저장 단추. 저장이 막힌 앱 안에서는 저장하기 대신 캡처할 수 있게 크게 보여 준다 (T17.6) */
function ShareActions({ image, title, alt }: { image: MadeImage; title: string; alt: string }) {
  const [shareFailed, setShareFailed] = useState(false);
  const inApp = useInAppBrowser();
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <ShareButton image={image} title={title} onFail={setShareFailed} />
        {inApp ? (
          <ImageViewer src={image.url} alt={alt} />
        ) : (
          <Button asChild variant="outline">
            <a href={image.url} download={image.file.name}>
              저장하기
            </a>
          </Button>
        )}
      </div>
      {inApp && (
        <p className="text-sm text-muted-foreground" data-in-app>
          크게 보기를 누르고 화면을 캡처해 주세요. 그림을 누르면 닫혀요.
        </p>
      )}
      {shareFailed && (
        <FailureNote>공유하지 못했어요. {SAVE_GUIDES[inApp ? 'capture' : 'save']}</FailureNote>
      )}
    </>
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
        <FailureNote>
          이미지를 만들지 못했어요. 다시 눌러 주세요. ({FAILURE_TEXT[failure]})
        </FailureNote>
      )}
    </>
  );
}

/** 미리보기와 공유·저장 단추 */
function ImagePreview(props: {
  image: MadeImage;
  title: string;
  alt: string;
  includeBirth: string;
}) {
  const { image, title, alt, includeBirth } = props;
  return (
    <figure className="space-y-2">
      {/* 브라우저에서 만든 blob 주소라 next/image를 쓰지 않는다 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.url}
        alt={alt}
        className="w-full max-w-sm rounded border"
        data-include-birth={includeBirth}
      />
      <ShareActions image={image} title={title} alt={alt} />
    </figure>
  );
}

/** 이미지 칸의 내용 */
export interface ShareImagePanelProps {
  /** 제목의 id와 글 */
  readonly titleId: string;
  readonly title: string;
  /** 이미지에 든 내용. 바뀌면 만들어 둔 이미지를 버린다 */
  readonly contentKey: string;
  readonly source: ShareImageSource;
  readonly file: ShareFileInfo;
  /** 미리보기의 대체 글 */
  readonly alt: string;
  /** 생년월일시를 넣은 사람 (미리보기의 data-include-birth, e2e가 본다) */
  readonly includeBirth: string;
  /** 안내와 고르는 칸 */
  readonly children: ReactNode;
}

/**
 * 이미지 칸 (T6.3, 결과 이미지와 궁합 이미지가 함께 쓴다): 만들기 → 미리보기 → 공유·저장.
 * 이미지는 이 기기에서만 만든다 (NFR-PRIV-02).
 * 공유는 미리보기 뒤에 단추로 연다 (클릭 바로 다음에만 공유 시트를 여는 브라우저가 있다).
 */
export function ShareImagePanel(props: ShareImagePanelProps) {
  const { titleId, file, alt, includeBirth } = props;
  const { image, state, failure, make } = useShareImage(props.contentKey, props.source, file);
  return (
    <ScreenSection
      titleId={titleId}
      title={props.title}
      data-share={state}
      data-share-error={state === 'error' ? failure : undefined}
    >
      <div className="space-y-3">
        {props.children}
        <MakeButton state={state} failure={failure} onMake={() => void make()} />
        {image !== null && (
          <ImagePreview image={image} title={file.title} alt={alt} includeBirth={includeBirth} />
        )}
      </div>
    </ScreenSection>
  );
}
