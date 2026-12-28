/** 동전 셋을 던져 나온 앞면의 수 (T12.4). 치우치지 않게 브라우저의 암호용 난수를 쓴다 */
import { COIN_COUNT } from '@yeoksul/engine';

/** 난수 한 바이트에서 동전 하나는 한 자리(비트)다 */
export function headsOfByte(byte: number): number {
  return Array.from({ length: COIN_COUNT }, (_, index) => (byte >> index) & 1).filter(
    (side) => side === 1,
  ).length;
}

/** 동전 셋 던지기 */
export function tossCoins(): number {
  const [byte = 0] = crypto.getRandomValues(new Uint8Array(1));
  return headsOfByte(byte);
}
