/**
 * 운을 하늘에 빗댄 말 (T20.1, 쉬운 모드): 앞쪽과 뒤쪽이 나에게 맞는 기운인지에 따라 맑음·구름·흐림으로 적는다.
 * 판단은 운의 풀이(luck-pairs 표)와 같은 역할을 쓰고, 여기서는 한눈에 보이게 짧게만 부른다.
 */
import { luckToneOfRole, type LuckInteraction } from '@yeoksul/engine';
import type { LuckTone } from '@yeoksul/knowledge';

/** 앞쪽과 뒤쪽의 하늘과 묶어 부르는 이름 */
export interface LuckSky {
  readonly front: LuckTone;
  readonly back: LuckTone;
  readonly label: string;
}

/** 앞쪽 → 뒤쪽의 이름 */
const SKY_LABELS: Readonly<Record<LuckTone, Readonly<Record<LuckTone, string>>>> = {
  good: { good: '맑음', even: '맑고 잔잔', caution: '맑다 흐림' },
  even: { good: '점점 맑음', even: '잔잔함', caution: '점점 흐림' },
  caution: { good: '흐리다 맑음', even: '차츰 갬', caution: '흐림' },
};

/** 운 하나의 하늘. 맞는 기운을 하나로 정하지 못한 사주는 없다 */
export function luckSkyOf({
  stemRole,
  branchRole,
}: Pick<LuckInteraction, 'stemRole' | 'branchRole'>): LuckSky | null {
  if (stemRole === 'none' || branchRole === 'none') return null;
  const [front, back] = [luckToneOfRole(stemRole), luckToneOfRole(branchRole)];
  return { front, back, label: SKY_LABELS[front][back] };
}
