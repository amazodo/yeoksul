'use client';

import { useRef } from 'react';

import { Button } from '@/components/ui/button';

/**
 * 이미지 크게 보기 (T17.6): 저장이 막힌 앱 안에서 화면을 캡처할 수 있게, 이미지만 화면에 꽉 차게 띄운다.
 * 캡처에 섞이지 않게 닫는 단추를 따로 그리지 않고, 화면 전체를 닫는 단추로 쓴다
 */
export function ImageViewer({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button type="button" onClick={() => dialog.current?.showModal()}>
        크게 보기
      </Button>
      <dialog
        ref={dialog}
        aria-label="이미지 크게 보기"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-band p-0"
      >
        <button
          type="button"
          aria-label="크게 보기 닫기"
          className="flex size-full items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
          onClick={() => dialog.current?.close()}
        >
          {/* 브라우저에서 만든 blob 주소라 next/image를 쓰지 않는다 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-full max-w-full object-contain" />
        </button>
      </dialog>
    </>
  );
}
