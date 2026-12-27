import type { CalculationOptions } from '@yeoksul/engine';
import {
  DEFAULT_SCHOOL_PROFILE_ID,
  getSchoolProfile,
  listSchoolProfiles,
  type JasiRule,
  type TrueSolarTimeMode,
} from '@yeoksul/knowledge';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/** 고를 수 있는 자시 처리 (PRD 6.1) */
export const JASI_RULE_CHOICES: readonly JasiRule[] = ['jeongJasi', 'yaJasi'];

/** 고를 수 있는 진태양시 처리 (PRD 6.1) */
export const TRUE_SOLAR_TIME_CHOICES: readonly TrueSolarTimeMode[] = ['longitude', 'off'];

/**
 * 계산 설정: 학파 프로파일과, 그 위에 덮어쓴 자시·진태양시 (null이면 프로파일 값을 따른다).
 * spouseStar는 관계 풀이에 배우자 별(성별)을 쓸지다 (T8.4, v1.1 결정 P2: 기본 켬)
 */
export interface CalcSettings {
  readonly profileId: string;
  readonly jasiRule: JasiRule | null;
  readonly trueSolarTime: TrueSolarTimeMode | null;
  readonly spouseStar: boolean;
}

/** 처음 설정: 기본 프로파일, 덮어쓰기 없음 */
export const DEFAULT_CALC_SETTINGS: CalcSettings = {
  profileId: DEFAULT_SCHOOL_PROFILE_ID,
  jasiRule: null,
  trueSolarTime: null,
  spouseStar: true,
};

/** 브라우저 저장소 키 (계산 설정만 저장하고 사주 정보는 저장하지 않는다, T2.6) */
export const CALC_SETTINGS_STORAGE_KEY = 'yeoksul-calc-settings';

/** 계산 설정 상태와 바꾸는 동작 */
interface CalcSettingsState extends CalcSettings {
  /** 프로파일을 고르면 덮어쓴 자시·진태양시를 지우고 그 프로파일 값으로 돌아간다 */
  readonly setProfile: (profileId: string) => void;
  readonly setJasiRule: (jasiRule: JasiRule) => void;
  readonly setTrueSolarTime: (trueSolarTime: TrueSolarTimeMode) => void;
  readonly setSpouseStar: (spouseStar: boolean) => void;
  readonly reset: () => void;
}

/** 엔진 계산 옵션으로 바꾼다 (덮어쓰지 않은 항목은 빼서 프로파일 값을 쓰게 한다) */
export function calculationOptionsOf(settings: CalcSettings): CalculationOptions {
  return {
    profileId: settings.profileId,
    ...(settings.jasiRule === null ? {} : { jasiRule: settings.jasiRule }),
    ...(settings.trueSolarTime === null ? {} : { trueSolarTime: settings.trueSolarTime }),
  };
}

/** 사주 계산 결과가 달라지는 설정이 바뀔 때마다 부른다 (저장값을 읽을 때 포함) */
export function onCalculationOptionsChange(listener: () => void): () => void {
  return useCalcSettingsStore.subscribe((settings, previous) => {
    const changed =
      settings.profileId !== previous.profileId ||
      settings.jasiRule !== previous.jasiRule ||
      settings.trueSolarTime !== previous.trueSolarTime;
    if (changed) listener();
  });
}

/** 기본 설정 그대로인지 ('기본값으로' 단추를 끌 때) */
export function isDefaultCalcSettings(settings: CalcSettings): boolean {
  return (
    settings.profileId === DEFAULT_SCHOOL_PROFILE_ID &&
    settings.jasiRule === null &&
    settings.trueSolarTime === null &&
    settings.spouseStar
  );
}

/** 프로파일 값과 같으면 덮어쓰지 않은 것(null)으로 둔다 (엔진도 같은 값은 덮어쓴 것으로 치지 않는다) */
function overrideOf<T extends string>(value: T, profileValue: T): T | null {
  return value === profileValue ? null : value;
}

/** 목록에 있는 값이면 그 값, 아니면 null */
function oneOf<T extends string>(choices: readonly T[], value: unknown): T | null {
  return choices.find((choice) => choice === value) ?? null;
}

/**
 * 저장소에서 읽은 값을 확인한다. 없는 프로파일이나 모르는 값은 기본으로 되돌린다
 * (프로파일이 바뀌거나 저장값이 망가져도 계산이 멈추지 않게).
 */
export function sanitizeCalcSettings(value: unknown): CalcSettings {
  if (typeof value !== 'object' || value === null) return DEFAULT_CALC_SETTINGS;
  const record = value as Record<string, unknown>;
  const profileIds = listSchoolProfiles().map((profile) => profile.id);
  return {
    profileId: oneOf(profileIds, record.profileId) ?? DEFAULT_SCHOOL_PROFILE_ID,
    jasiRule: oneOf(JASI_RULE_CHOICES, record.jasiRule),
    trueSolarTime: oneOf(TRUE_SOLAR_TIME_CHOICES, record.trueSolarTime),
    spouseStar: typeof record.spouseStar === 'boolean' ? record.spouseStar : true,
  };
}

/**
 * 계산 설정 상태 (전문가 모드, T2.6). 화면 모드처럼 브라우저에 기억하되 사주 정보는 넣지 않는다.
 * 서버 렌더링과 어긋나지 않도록 저장값은 첫 화면 뒤에 읽는다 (CalcSettingsHydrator).
 */
export const useCalcSettingsStore = create<CalcSettingsState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_CALC_SETTINGS,
      setProfile: (profileId) => {
        set({ profileId, jasiRule: null, trueSolarTime: null });
      },
      setJasiRule: (jasiRule) => {
        const profile = getSchoolProfile(get().profileId);
        set({ jasiRule: overrideOf(jasiRule, profile.settings.jasiRule) });
      },
      setTrueSolarTime: (trueSolarTime) => {
        const profile = getSchoolProfile(get().profileId);
        set({ trueSolarTime: overrideOf(trueSolarTime, profile.settings.trueSolarTime) });
      },
      setSpouseStar: (spouseStar) => {
        set({ spouseStar });
      },
      reset: () => {
        set(DEFAULT_CALC_SETTINGS);
      },
    }),
    {
      name: CALC_SETTINGS_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ profileId, jasiRule, trueSolarTime, spouseStar }) => ({
        profileId,
        jasiRule,
        trueSolarTime,
        spouseStar,
      }),
      merge: (persisted, current) => ({ ...current, ...sanitizeCalcSettings(persisted) }),
      skipHydration: true,
    },
  ),
);
