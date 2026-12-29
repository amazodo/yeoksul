'use client';

import Link from 'next/link';

import { SCREEN_TITLE_CLASS, ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { Button } from '@/components/ui/button';
import { HOME_PATH } from '@/features/navigation/paths';
import { openHomeOnClick } from '@/features/navigation/screens';
import { cn } from '@/lib/utils';

/** 입력으로 돌아가는 단추 */
export function BackToForm({ label, className }: { label: string; className?: string }) {
  return (
    <Button asChild variant="outline" className={cn('w-full sm:w-auto', className)}>
      <Link href={HOME_PATH} prefetch={false} onClick={openHomeOnClick}>
        {label}
      </Link>
    </Button>
  );
}

/** 입력이 없을 때 (기억하기를 켜지 않았으면 새로 고칠 때 입력이 사라진다, NFR-PRIV-02) */
export function NoInput() {
  return (
    <>
      <ScreenBand title={<h1 className={SCREEN_TITLE_CLASS}>입력한 사주 정보가 없습니다</h1>}>
        <p>
          새로 고치면 입력값이 지워집니다. 첫 화면에서 '이 기기에 기억하기'를 켜고 사주를 보면
          다음에 열어도 남아 있습니다.
        </p>
      </ScreenBand>
      <ScreenBody>
        <BackToForm label="사주 입력하기" />
      </ScreenBody>
    </>
  );
}
