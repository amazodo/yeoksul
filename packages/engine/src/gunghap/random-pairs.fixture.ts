/**
 * 무작위 궁합 쌍 (T10.4): 씨앗이 정해진 난수로 만들어 돌릴 때마다 같다.
 * 월주는 해마다 열두 달, 시주는 날마다 열두 시가 육십갑자로 이어지는 것을 써서 있을 수 있는 네 기둥만 만든다.
 */
import { getSchoolProfile } from '@yeoksul/knowledge';

import { profileJudgmentOf } from '../chart/profile-comparison';
import { ganjiAt, SEXAGENARY_CYCLE_LENGTH } from '../ganji/sexagenary';
import { compareGunghap, type GunghapComparison, type GunghapPerson } from './compare';

/** 완료 조건의 쌍 수 (계획서 11절) */
export const RANDOM_PAIR_COUNT = 4000;

/** 최소 표준 난수(Lehmer)의 곱수와 법 */
const RANDOM_MULTIPLIER = 16807;
const RANDOM_MODULUS = 2147483647;
const RANDOM_SEED = 11;

const BRANCH_COUNT = 12;
/** 甲子년의 첫 달은 丙寅월 */
const FIRST_MONTH_INDEX = 2;

/** 0 이상 limit 미만의 정수를 차례로 내는 난수 */
function randomSequence(): (limit: number) => number {
  let state = RANDOM_SEED;
  return (limit) => {
    state = (state * RANDOM_MULTIPLIER) % RANDOM_MODULUS;
    return state % limit;
  };
}

/** 무작위 사주와 그 억부 판단 */
function randomPerson(next: (limit: number) => number, hourKnown: boolean): GunghapPerson {
  const year = next(SEXAGENARY_CYCLE_LENGTH);
  const month = year * BRANCH_COUNT + FIRST_MONTH_INDEX + next(BRANCH_COUNT);
  const day = next(SEXAGENARY_CYCLE_LENGTH);
  const hour = day * BRANCH_COUNT + next(BRANCH_COUNT);
  const pillars = {
    year: ganjiAt(year),
    month: ganjiAt(month % SEXAGENARY_CYCLE_LENGTH),
    day: ganjiAt(day),
    hour: hourKnown ? ganjiAt(hour % SEXAGENARY_CYCLE_LENGTH) : null,
  };
  return { pillars, eokbu: profileJudgmentOf(pillars, getSchoolProfile()).yongsin.eokbu };
}

/** 무작위 쌍의 비교 결과. swapped는 두 사람을 바꾼 비교다 */
export function randomComparisons(
  hourKnown: boolean,
): { comparison: GunghapComparison; swapped: GunghapComparison }[] {
  const next = randomSequence();
  return Array.from({ length: RANDOM_PAIR_COUNT }, () => {
    const [first, second] = [randomPerson(next, hourKnown), randomPerson(next, hourKnown)];
    return {
      comparison: compareGunghap(first, second),
      swapped: compareGunghap(second, first),
    };
  });
}
