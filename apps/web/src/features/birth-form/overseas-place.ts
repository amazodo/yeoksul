import { fixedOffsetTimeZone, type OverseasBirthPlace } from '@yeoksul/engine';

import type { BirthFormValues } from './form-values';
import { loadedWorldZones } from './world-zones';

/** 해외 출생지 검증 메시지 (FR-IN-06) */
export const OVERSEAS_MESSAGES = {
  loading: '해외 시간대 목록을 불러오는 중입니다. 잠시 뒤 다시 누르세요.',
  country: '태어난 나라를 고르세요.',
  zone: '태어난 곳의 시간대를 고르세요.',
  longitude: '경도는 0~180 사이 숫자로 넣으세요. (예: 74.01)',
} as const;

/** 해외 출생지 칸 하나의 오류 */
export interface OverseasIssue {
  readonly path: 'country' | 'zoneId' | 'longitude';
  readonly message: string;
}

const MAX_LONGITUDE = 180;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const PAD_DIGITS = 2;
/** 직접 정하는 표준시 범위와 간격 (분): UTC−12:00 ~ UTC+14:00, 15분 */
const OFFSET_MIN_MINUTES = -720;
const OFFSET_MAX_MINUTES = 840;
const OFFSET_STEP_MINUTES = 15;
/** 경도: 0~180, 소수점 아래 여섯 자리까지 */
const LONGITUDE_PATTERN = /^\d{1,3}(\.\d{1,6})?$/;

/** 경도 칸 → 동경 +, 서경 − (올바르지 않으면 undefined) */
export function signedLongitudeOf(
  values: Pick<BirthFormValues, 'longitude' | 'longitudeSide'>,
): number | undefined {
  const text = values.longitude.trim();
  if (!LONGITUDE_PATTERN.test(text)) return undefined;
  const degrees = Number(text);
  if (degrees > MAX_LONGITUDE) return undefined;
  return values.longitudeSide === 'W' ? -degrees : degrees;
}

/** 해외 출생지 칸의 오류 (시간대 묶음을 아직 못 받았으면 그 안내) */
export function overseasIssues(values: BirthFormValues): OverseasIssue[] {
  const world = loadedWorldZones();
  if (world === null) return [{ path: 'country', message: OVERSEAS_MESSAGES.loading }];
  const issues: OverseasIssue[] = [];
  const zones = world.worldZonesOf(values.country);
  if (world.findWorldCountry(values.country) === undefined) {
    issues.push({ path: 'country', message: OVERSEAS_MESSAGES.country });
  } else if (!zones.some((zone) => zone.id === values.zoneId)) {
    issues.push({ path: 'zoneId', message: OVERSEAS_MESSAGES.zone });
  }
  if (signedLongitudeOf(values) === undefined) {
    issues.push({ path: 'longitude', message: OVERSEAS_MESSAGES.longitude });
  }
  return issues;
}

/** 검증을 통과한 폼 값 → 해외 출생지 (직접 정한 표준시면 그 고정 오프셋) */
export function overseasPlaceOf(values: BirthFormValues): OverseasBirthPlace {
  const world = loadedWorldZones();
  const country = world?.findWorldCountry(values.country);
  const zone = world?.findWorldZone(values.zoneId);
  const table = world?.worldTimeZoneTable(values.zoneId);
  const longitude = signedLongitudeOf(values);
  if (country === undefined || zone === undefined || table === undefined || longitude === undefined)
    throw new Error('검증하지 않은 해외 출생지입니다');
  const override = values.offsetOverride === '' ? undefined : Number(values.offsetOverride);
  return {
    region: 'overseas',
    name: `${country.name} · ${zone.city}`,
    country: country.code,
    zoneId: zone.id,
    longitude,
    timeZone: override === undefined ? table : fixedOffsetTimeZone(override * SECONDS_PER_MINUTE),
  };
}

/** 직접 고를 수 있는 표준시 (분, UTC−12:00 ~ UTC+14:00, 15분 간격) */
export function offsetChoices(): number[] {
  const count = (OFFSET_MAX_MINUTES - OFFSET_MIN_MINUTES) / OFFSET_STEP_MINUTES + 1;
  return Array.from(
    { length: count },
    (_, index) => OFFSET_MIN_MINUTES + index * OFFSET_STEP_MINUTES,
  );
}

/** UTC 오프셋(분) → 'UTC+09:00' · 'UTC−05:00' */
export function offsetText(minutes: number): string {
  const sign = minutes < 0 ? '−' : '+';
  const hours = String(Math.floor(Math.abs(minutes) / MINUTES_PER_HOUR)).padStart(PAD_DIGITS, '0');
  const rest = String(Math.abs(minutes) % MINUTES_PER_HOUR).padStart(PAD_DIGITS, '0');
  return `UTC${sign}${hours}:${rest}`;
}
