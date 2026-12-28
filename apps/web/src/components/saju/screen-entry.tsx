import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { openScreen } from '@/features/navigation/screens';

/** 화면 코드를 받는 상태 */
type EntryState = 'idle' | 'loading' | 'failed';

/** 화면 열기. 코드를 다 받은 뒤에 옮겨, 못 받아도 결과 화면과 입력이 그대로 남는다 (첫 화면과 같은 방식) */
function useOpenScreen(path: string, load: () => Promise<unknown>) {
  const [state, setState] = useState<EntryState>('idle');
  const open = async () => {
    setState('loading');
    try {
      await load().catch(load);
    } catch {
      setState('failed');
      return;
    }
    openScreen(path);
  };
  return { state, open };
}

/** 결과 화면에서 다른 화면으로 가는 칸 */
export interface ScreenEntryProps {
  /** 칸 제목의 id (칸 바로가기가 쓴다) */
  readonly titleId: string;
  /** 칸 제목이자 화면 이름 */
  readonly title: string;
  readonly description: string;
  readonly buttonLabel: string;
  readonly path: string;
  readonly load: () => Promise<unknown>;
}

/** 무엇을 보는지와 그 화면으로 가는 단추 (T10.5, T11.4, T12.4). 코드를 못 받으면 까닭과 할 일을 보인다 */
export function ScreenEntry(props: ScreenEntryProps) {
  const { titleId, title, description, buttonLabel, path, load } = props;
  const { state, open } = useOpenScreen(path, load);
  return (
    <section aria-labelledby={titleId} className="space-y-3">
      <h2 id={titleId} className="font-semibold">
        {title}
      </h2>
      <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
      <Button
        type="button"
        variant="outline"
        disabled={state === 'loading'}
        onClick={() => {
          void open();
        }}
      >
        {state === 'loading' ? '불러오는 중…' : buttonLabel}
      </Button>
      {state === 'failed' && (
        <p role="alert" className="text-sm text-destructive">
          {title} 화면을 불러오지 못했어요. 입력은 그대로 있으니 연결을 확인하고 다시 눌러 주세요.
          계속 안 되면 새로 고친 뒤 다시 입력해 주세요.
        </p>
      )}
    </section>
  );
}
