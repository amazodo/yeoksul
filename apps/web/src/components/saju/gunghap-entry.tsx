import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { GUNGHAP_PATH } from '@/features/navigation/paths';
import { loadGunghapScreen, openScreen } from '@/features/navigation/screens';

/** 화면 코드를 받는 상태 */
type EntryState = 'idle' | 'loading' | 'failed';

/** 궁합 화면 열기. 코드를 다 받은 뒤에 옮겨, 못 받아도 결과 화면과 입력이 그대로 남는다 (첫 화면과 같은 방식) */
function useOpenGunghap() {
  const [state, setState] = useState<EntryState>('idle');
  const open = async () => {
    setState('loading');
    try {
      await loadGunghapScreen().catch(loadGunghapScreen);
    } catch {
      setState('failed');
      return;
    }
    openScreen(GUNGHAP_PATH);
  };
  return { state, open };
}

/** 결과 화면의 궁합 칸: 무엇을 보는지와 궁합 화면으로 가는 단추 (T10.5, FR-GH-01) */
export function GunghapEntry() {
  const { state, open } = useOpenGunghap();
  return (
    <section aria-labelledby="gunghap-title" className="space-y-3">
      <h2 id="gunghap-title" className="font-semibold">
        궁합
      </h2>
      <p className="text-xs leading-relaxed text-muted-foreground">
        부부나 연인의 사주를 내 사주와 나란히 놓고 잘 맞는 점과 맞춰 갈 점을 봐요. 점수는 매기지
        않아요. 상대가 태어난 시각을 몰라도 볼 수 있어요.
      </p>
      <Button
        type="button"
        variant="outline"
        disabled={state === 'loading'}
        onClick={() => {
          void open();
        }}
      >
        {state === 'loading' ? '불러오는 중…' : '궁합 보기'}
      </Button>
      {state === 'failed' && (
        <p role="alert" className="text-sm text-destructive">
          궁합 화면을 불러오지 못했어요. 내 사주는 그대로 있으니 연결을 확인하고 다시 눌러 주세요.
          계속 안 되면 새로 고친 뒤 다시 입력해 주세요.
        </p>
      )}
    </section>
  );
}
