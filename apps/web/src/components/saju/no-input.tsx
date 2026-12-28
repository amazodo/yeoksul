'use client';

import Link from 'next/link';

import { SCREEN_TITLE_CLASS, ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { Button } from '@/components/ui/button';
import { HOME_PATH } from '@/features/navigation/paths';
import { openHomeOnClick } from '@/features/navigation/screens';

/** 입력으로 돌아가는 단추 */
export function BackToForm({ label }: { label: string }) {
  return (
    <Button asChild variant="outline" className="w-full sm:w-auto">
      <Link href={HOME_PATH} prefetch={false} onClick={openHomeOnClick}>
        {label}
      </Link>
    </Button>
  );
}

/** 입력이 없을 때 (새로 고침하면 입력이 사라진다, NFR-PRIV-02) */
export function NoInput() {
  return (
    <>
      <ScreenBand title={<h1 className={SCREEN_TITLE_CLASS}>입력한 사주 정보가 없습니다</h1>}>
        <p>입력값은 이 기기에 저장하지 않아서 새로 고침하면 지워집니다.</p>
      </ScreenBand>
      <ScreenBody>
        <BackToForm label="사주 입력하기" />
      </ScreenBody>
    </>
  );
}
