import { Button } from '@/components/ui/button';
import { keptNameKey, SHORTLIST_LIMIT, type KeptName } from '@/features/naming/name-shortlist';
import { useNameShortlistStore } from '@/stores/name-shortlist-store';

/** 이름을 담거나 빼는 단추 (T18.8). 누른 이름만 이 기기에 남는다 */
export function KeepButton({ kept }: { kept: KeptName }) {
  const { names, keep, drop } = useNameShortlistStore();
  const key = keptNameKey(kept);
  const isKept = names.some((name) => keptNameKey(name) === key);
  const isFull = !isKept && names.length >= SHORTLIST_LIMIT;
  const name = `${kept.entry.surname}${kept.entry.givenName}`;
  return (
    <Button
      type="button"
      variant={isKept ? 'secondary' : 'outline'}
      size="sm"
      aria-pressed={isKept}
      aria-label={`${name} 담아 두기`}
      disabled={isFull}
      onClick={() => {
        if (isKept) drop(key);
        else keep(kept);
      }}
    >
      {isKept ? '담았어요 ✓' : '담아 두기'}
    </Button>
  );
}
