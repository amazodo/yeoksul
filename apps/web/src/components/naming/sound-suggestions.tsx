import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { cn } from '@/lib/utils';
import type { ElementSounds, SoundSuggestion } from '@/features/naming/naming-view';

/** 필요한 기운을 어떻게 골랐는지 한 줄 */
function leadOf({ hasOwner, needed, provisional }: SoundSuggestion): string {
  if (!hasOwner) return '성의 소리와 부딪치지 않는 첫소리를 보여 드려요.';
  if (needed === null) {
    return '필요한 기운을 하나로 정하지 않은 사주라, 성의 소리와 부딪치지 않는 첫소리를 보여 드려요.';
  }
  const lead = `이 사주에는 ${needed}의 기운이 필요해요. 그 기운을 가진 첫소리는 다음과 같아요.`;
  return provisional ? `${lead} 힘이 한쪽으로 뚜렷하게 기울지 않은 사주라 가볍게 봐 주세요.` : lead;
}

/** 오행 하나의 첫소리와 글자 예 */
function ElementSoundList({ item }: { item: ElementSounds }) {
  return (
    <li data-suggested={item.element}>
      <p className="text-sm font-semibold">{item.label}</p>
      <ul>
        {item.sounds.map((sound) => (
          <li key={sound.initial}>
            {sound.initial} — {sound.examples}
          </li>
        ))}
      </ul>
    </li>
  );
}

/** 성 다음에 올 두 글자의 소리 차례 */
function SoundOrders({ suggestion }: { suggestion: SoundSuggestion }) {
  if (suggestion.orders.length === 0) return null;
  return (
    <div className="space-y-1">
      <h3 className="text-sm font-semibold">두 글자 이름의 소리 차례</h3>
      <p>성 {suggestion.surname} 다음에 이렇게 놓으면 이웃한 소리가 부딪치지 않아요.</p>
      <ul className="list-disc pl-5" data-sound-orders>
        {suggestion.orders.map((order) => (
          <li key={order}>{order}</li>
        ))}
      </ul>
    </div>
  );
}

/** 직접 지을 때 어울리는 첫소리 (FR-NM-05, 접어 둠) */
export function SoundSuggestions({ suggestion }: { suggestion: SoundSuggestion }) {
  return (
    <details className="border-t border-primary/30 pt-5 leading-relaxed" data-sound-suggestions>
      <summary className={cn(PAGE_TITLE_CLASS, 'cursor-pointer')}>
        직접 지을 때 어울리는 첫소리
      </summary>
      <div className="max-w-2xl space-y-4 pt-4">
        <p>{leadOf(suggestion)}</p>
        <ul className="space-y-2">
          {suggestion.elements.map((item) => (
            <ElementSoundList key={item.element} item={item} />
          ))}
        </ul>
        <SoundOrders suggestion={suggestion} />
      </div>
    </details>
  );
}
