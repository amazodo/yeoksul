import { Button } from '@/components/ui/button';
import { useOpenScreen } from '@/features/navigation/use-open-screen';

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

/** 화면 코드를 못 받았을 때의 까닭과 할 일 */
export function OpenFailedNote({ title }: { title: string }) {
  return (
    <p role="alert" className="text-sm text-destructive">
      {title} 화면을 불러오지 못했어요. 입력은 그대로 있으니 연결을 확인하고 다시 눌러 주세요. 계속
      안 되면 새로 고친 뒤 다시 입력해 주세요.
    </p>
  );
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
      {state === 'failed' && <OpenFailedNote title={title} />}
    </section>
  );
}
