'use client';

import type { WorldZone } from '@yeoksul/engine/world-time-zones';
import { useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { BirthFormValues } from '@/features/birth-form/form-values';
import { offsetChoices, offsetText } from '@/features/birth-form/overseas-place';
import { useWorldZones, type WorldZonesModule } from '@/features/birth-form/world-zones';

import { ChoiceGroup } from './choice-group';
import { FIELD_IDS } from './field-ids';
import { FieldError } from './field-error';
import { NativeSelect } from './native-select';

/** 경도를 채울 소수 자릿수 */
const LONGITUDE_DIGITS = 2;
const SECONDS_PER_MINUTE = 60;
/** 이 해 전 출생이면 합쳐진 시간대 안내 (zone1970.tab) */
const MERGED_BEFORE_YEAR = 1970;

const SIDE_CHOICES = [
  { value: 'E', label: '동경' },
  { value: 'W', label: '서경' },
] as const;

/** 해외 출생지 칸 (FR-IN-05, T6.4): 나라 → 시간대(대표 도시) → 경도, 당시 표준시 직접 정하기 */
export function OverseasPlaceFields() {
  const world = useWorldZones();
  if (world === 'loading') {
    return <p className="text-sm text-muted-foreground">해외 나라 목록을 불러오는 중…</p>;
  }
  if (world === 'error') {
    return (
      <p role="alert" className="text-sm text-destructive">
        해외 나라 목록을 불러오지 못했어요. 연결을 확인하고 국내를 눌렀다가 다시 해외를 고르세요.
      </p>
    );
  }
  return (
    <div className="space-y-3 rounded-md border p-3" data-overseas-place>
      <CountrySelect world={world} />
      <ZoneField world={world} />
      <LongitudeField world={world} />
      <OffsetOverrideField />
      <OverseasNotes world={world} />
    </div>
  );
}

/** 시간대를 고르면 경도를 그 대표 도시 값으로 채운다 */
function usePickZone() {
  const { setValue, formState } = useFormContext<BirthFormValues>();
  const options = { shouldValidate: formState.isSubmitted };
  return (zone: WorldZone | undefined) => {
    setValue('zoneId', zone?.id ?? '', options);
    setValue(
      'longitude',
      zone === undefined ? '' : Math.abs(zone.longitude).toFixed(LONGITUDE_DIGITS),
      options,
    );
    setValue('longitudeSide', zone !== undefined && zone.longitude < 0 ? 'W' : 'E', options);
  };
}

/** 나라 고르기: 고르면 첫 시간대(인구가 많은 곳)와 그 경도가 들어간다 */
function CountrySelect({ world }: { world: WorldZonesModule }) {
  const { register, formState } = useFormContext<BirthFormValues>();
  const pickZone = usePickZone();
  const message = formState.errors.country?.message;
  const registration = register('country', {
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => {
      pickZone(world.worldZonesOf(event.target.value)[0]);
    },
  });
  return (
    <div className="space-y-1">
      <Label htmlFor={FIELD_IDS.country}>나라</Label>
      <NativeSelect
        id={FIELD_IDS.country}
        aria-invalid={message !== undefined}
        aria-describedby={message === undefined ? undefined : FIELD_IDS.countryError}
        {...registration}
      >
        <option value="">나라를 고르세요</option>
        {world.worldCountries().map((country) => (
          <option key={country.code} value={country.code}>
            {country.name}
          </option>
        ))}
      </NativeSelect>
      <FieldError id={FIELD_IDS.countryError} message={message} />
    </div>
  );
}

/** 시간대 이름: 'New York · 미 동부 시간 (UTC−05:00) — Eastern (most areas)' */
function zoneLabelOf(world: WorldZonesModule, zone: WorldZone): string {
  const seconds = world.currentStandardOffsetSeconds(zone.id) ?? 0;
  const comment = zone.comment === '' ? '' : ` — ${zone.comment}`;
  return `${zone.city} · ${zone.genericName} (${offsetText(seconds / SECONDS_PER_MINUTE)})${comment}`;
}

/** 시간대: 나라에 하나면 글로 보여 주고, 여럿이면 고른다 */
function ZoneField({ world }: { world: WorldZonesModule }) {
  const country = useWatch<BirthFormValues, 'country'>({ name: 'country' });
  const zones = world.worldZonesOf(country);
  const only = zones.length === 1 ? zones[0] : undefined;
  if (zones.length === 0) return null;
  if (only !== undefined) {
    return (
      <p id={FIELD_IDS.zone} className="text-sm">
        <span className="font-medium">시간대</span> {zoneLabelOf(world, only)}
      </p>
    );
  }
  return <ZoneSelect world={world} zones={zones} />;
}

/** 시간대 고르기 (나라 안 여러 시간대, zone1970.tab 순서) */
function ZoneSelect({ world, zones }: { world: WorldZonesModule; zones: readonly WorldZone[] }) {
  const { register, formState } = useFormContext<BirthFormValues>();
  const pickZone = usePickZone();
  const message = formState.errors.zoneId?.message;
  const registration = register('zoneId', {
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => {
      pickZone(zones.find((zone) => zone.id === event.target.value));
    },
  });
  return (
    <div className="space-y-1">
      <Label htmlFor={FIELD_IDS.zone}>시간대</Label>
      <NativeSelect
        id={FIELD_IDS.zone}
        aria-invalid={message !== undefined}
        aria-describedby={message === undefined ? undefined : FIELD_IDS.zoneError}
        {...registration}
      >
        {zones.map((zone) => (
          <option key={zone.id} value={zone.id}>
            {zoneLabelOf(world, zone)}
          </option>
        ))}
      </NativeSelect>
      <FieldError id={FIELD_IDS.zoneError} message={message} />
    </div>
  );
}

/** 경도: 동경·서경과 도(소수). 기본은 시간대 대표 도시, 태어난 도시 값으로 고칠 수 있다 */
function LongitudeField({ world }: { world: WorldZonesModule }) {
  const { register, formState } = useFormContext<BirthFormValues>();
  const message = formState.errors.longitude?.message;
  const describedBy = message === undefined ? '' : ` ${FIELD_IDS.longitudeError}`;
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={FIELD_IDS.longitude}>경도</Label>
        <ChoiceGroup
          label="경도 방향"
          choices={SIDE_CHOICES}
          registration={register('longitudeSide')}
        />
      </div>
      <Input
        id={FIELD_IDS.longitude}
        inputMode="decimal"
        autoComplete="off"
        aria-invalid={message !== undefined}
        aria-describedby={`${FIELD_IDS.longitudeHint}${describedBy}`}
        {...register('longitude')}
      />
      <LongitudeHint world={world} />
      <FieldError id={FIELD_IDS.longitudeError} message={message} />
    </div>
  );
}

/** 경도 도움말: 대표 도시 기준이라는 것과 고치면 좋은 까닭 */
function LongitudeHint({ world }: { world: WorldZonesModule }) {
  const zoneId = useWatch<BirthFormValues, 'zoneId'>({ name: 'zoneId' });
  const city = world.findWorldZone(zoneId)?.city;
  const base = city === undefined ? '시간대를 고르면 대표 도시 경도가 들어가요.' : `${city} 기준.`;
  return (
    <p id={FIELD_IDS.longitudeHint} className="text-xs text-muted-foreground">
      {base} 태어난 도시의 경도로 고치면 진태양시가 더 정확해요.
    </p>
  );
}

/** 당시 표준시 직접 정하기 (1970년 이전 합쳐진 시간대를 고칠 때, 전문가용) */
function OffsetOverrideField() {
  const { register, getValues } = useFormContext<BirthFormValues>();
  const [open] = useState(() => getValues('offsetOverride') !== '');
  return (
    <details open={open} className="text-sm">
      <summary className="cursor-pointer font-medium">당시 표준시 직접 정하기 (전문가)</summary>
      <div className="mt-2 space-y-1">
        <Label htmlFor={FIELD_IDS.offset}>당시 표준시</Label>
        <NativeSelect id={FIELD_IDS.offset} {...register('offsetOverride')}>
          <option value="">시간대 기록 그대로 (권장)</option>
          {offsetChoices().map((minutes) => (
            <option key={minutes} value={String(minutes)}>
              {offsetText(minutes)} (서머타임 없음)
            </option>
          ))}
        </NativeSelect>
        <p className="text-xs text-muted-foreground">
          출생 당시 시간대 기록이 대표 도시와 다를 때만 고르세요. 고르면 서머타임 없이 이 오프셋으로
          계산해요.
        </p>
      </div>
    </details>
  );
}

/** 해외 출생 안내: 1970년 이전 합쳐진 시간대, 음력 기준, 남반구 월주 */
function OverseasNotes({ world }: { world: WorldZonesModule }) {
  const [year, calendar, zoneId] = useWatch<BirthFormValues, ['year', 'calendar', 'zoneId']>({
    name: ['year', 'calendar', 'zoneId'],
  });
  const zone = world.findWorldZone(zoneId);
  const notes = [
    Number(year) > 0 && Number(year) < MERGED_BEFORE_YEAR && zone !== undefined
      ? `1970년 이전 출생은 같은 시간대로 합쳐진 대표 도시(${zone.city})의 기록으로 계산해요. 당시 표준시가 달랐다면 위에서 직접 정하세요.`
      : '',
    calendar === 'lunar'
      ? '해외 출생의 음력 날짜도 한국 음력(한국천문연구원) 기준으로 양력으로 바꿔요. 그 나라 음력과 하루가 다를 수 있으니, 양력 날짜를 알면 양력으로 넣는 것이 가장 정확해요.'
      : '',
    zone !== undefined && zone.latitude < 0
      ? '남반구 출생도 월주를 뒤집지 않아요. 절기는 태양의 위치로 정해 지구 어디서나 같아요.'
      : '',
  ].filter((note) => note !== '');
  if (notes.length === 0) return null;
  return (
    <ul role="note" className="list-disc space-y-1 pl-4 text-xs leading-snug text-muted-foreground">
      {notes.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  );
}
