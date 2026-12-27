'use client';

import Link from 'next/link';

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
    <section className="space-y-4">
      <h1 className="text-xl font-bold">입력한 사주 정보가 없습니다</h1>
      <p className="text-sm leading-relaxed text-muted-foreground">
        입력값은 이 기기에 저장하지 않아서 새로 고침하면 지워집니다.
      </p>
      <BackToForm label="사주 입력하기" />
    </section>
  );
}
