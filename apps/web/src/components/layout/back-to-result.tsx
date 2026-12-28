import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { RESULT_PATH } from '@/features/navigation/paths';
import { openResultOnClick } from '@/features/navigation/screens';

/** 내 사주 결과 화면으로 돌아가는 단추 (궁합·이름 화면) */
export function BackToResult() {
  return (
    <Button asChild variant="outline" className="w-full sm:w-auto">
      <Link href={RESULT_PATH} prefetch={false} onClick={openResultOnClick}>
        내 사주로 돌아가기
      </Link>
    </Button>
  );
}
