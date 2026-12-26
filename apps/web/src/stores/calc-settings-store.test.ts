import { calculateSaju, type BirthInput, type CalculationResult } from '@yeoksul/engine';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { appliedSettings } from '@/features/saju/applied-settings';

import { useBirthInputStore } from './birth-input-store';
import {
  CALC_SETTINGS_STORAGE_KEY,
  DEFAULT_CALC_SETTINGS,
  calculationOptionsOf,
  isDefaultCalcSettings,
  sanitizeCalcSettings,
  useCalcSettingsStore,
} from './calc-settings-store';

// 테스트는 node 환경이라 브라우저 저장소를 메모리로 흉내 낸다 (스토어를 불러오기 전에)
const memory = vi.hoisted(() => {
  const data = new Map<string, string>();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true });
  return data;
});

const SEOUL = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;

/** 1990-05-15 양력 서울 남성, 시각만 바꿔 쓴다 */
function input(hour: number, minute: number): BirthInput {
  return {
    date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
    time: { known: true, hour, minute },
    sex: 'male',
    place: SEOUL,
  };
}

/** 입력 스토어의 지금 계산 결과 (실패하면 테스트 실패) */
function shownResult(): CalculationResult {
  const outcome = useBirthInputStore.getState().calculation?.outcome;
  if (outcome?.ok !== true) throw new Error('계산 결과가 없습니다');
  return outcome.result;
}

/** 엔진에 같은 설정을 직접 넣은 결과 */
function engineResult(birth: BirthInput): CalculationResult {
  const outcome = calculateSaju(birth, calculationOptionsOf(useCalcSettingsStore.getState()));
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

/** 간지 두 글자 */
function ganji(result: CalculationResult, position: 'day' | 'hour'): string {
  const pillar = result.pillars[position];
  return pillar === null ? '' : `${pillar.stem}${pillar.branch}`;
}

beforeEach(() => {
  memory.clear();
  useCalcSettingsStore.getState().reset();
});

describe('계산 설정 → 엔진 옵션 (T2.6)', () => {
  it('덮어쓰지 않은 항목은 빼서 프로파일 값을 쓰게 한다', () => {
    expect(calculationOptionsOf(DEFAULT_CALC_SETTINGS)).toEqual({ profileId: 'default' });
    expect(
      calculationOptionsOf({
        profileId: 'saryeong',
        jasiRule: 'yaJasi',
        trueSolarTime: 'off',
        spouseStar: false,
      }),
    ).toEqual({ profileId: 'saryeong', jasiRule: 'yaJasi', trueSolarTime: 'off' });
  });

  it('저장값이 망가졌거나 없는 프로파일이면 기본으로 되돌린다', () => {
    expect(sanitizeCalcSettings(null)).toEqual(DEFAULT_CALC_SETTINGS);
    expect(sanitizeCalcSettings('x')).toEqual(DEFAULT_CALC_SETTINGS);
    expect(sanitizeCalcSettings({ profileId: 'nope', jasiRule: 'x', trueSolarTime: 1 })).toEqual(
      DEFAULT_CALC_SETTINGS,
    );
    expect(sanitizeCalcSettings({ profileId: 'saryeong', jasiRule: 'yaJasi' })).toEqual({
      profileId: 'saryeong',
      jasiRule: 'yaJasi',
      trueSolarTime: null,
      spouseStar: true,
    });
    expect(sanitizeCalcSettings({ spouseStar: false }).spouseStar).toBe(false);
    expect(sanitizeCalcSettings({ spouseStar: 'no' }).spouseStar).toBe(true);
  });
});

describe('계산 설정 스토어 (T2.6)', () => {
  it('프로파일 값과 같은 값은 덮어쓰지 않은 것으로 두고, 프로파일을 고르면 덮어쓰기를 지운다', () => {
    const store = useCalcSettingsStore.getState();
    store.setJasiRule('jeongJasi');
    expect(isDefaultCalcSettings(useCalcSettingsStore.getState())).toBe(true);
    store.setJasiRule('yaJasi');
    store.setTrueSolarTime('off');
    expect(useCalcSettingsStore.getState()).toMatchObject({
      jasiRule: 'yaJasi',
      trueSolarTime: 'off',
    });
    store.setProfile('saryeong');
    expect(useCalcSettingsStore.getState()).toMatchObject({
      profileId: 'saryeong',
      jasiRule: null,
      trueSolarTime: null,
    });
  });

  it('배우자 별을 끄면 기본 설정과 달라지고, 프로파일을 바꿔도 그대로다 (T8.4)', () => {
    const store = useCalcSettingsStore.getState();
    store.setSpouseStar(false);
    expect(isDefaultCalcSettings(useCalcSettingsStore.getState())).toBe(false);
    store.setProfile('saryeong');
    expect(useCalcSettingsStore.getState().spouseStar).toBe(false);
    store.reset();
    expect(useCalcSettingsStore.getState().spouseStar).toBe(true);
  });

  it('계산 설정만 브라우저에 기억하고, 읽을 때 값을 확인한다', async () => {
    useCalcSettingsStore.getState().setTrueSolarTime('off');
    expect(JSON.parse(memory.get(CALC_SETTINGS_STORAGE_KEY) ?? '{}')).toEqual({
      state: { profileId: 'default', jasiRule: null, trueSolarTime: 'off', spouseStar: true },
      version: 0,
    });
    memory.set(
      CALC_SETTINGS_STORAGE_KEY,
      JSON.stringify({ state: { profileId: 'gone', jasiRule: 'yaJasi' }, version: 0 }),
    );
    await useCalcSettingsStore.persist.rehydrate();
    expect(useCalcSettingsStore.getState()).toMatchObject({
      profileId: 'default',
      jasiRule: 'yaJasi',
      trueSolarTime: null,
    });
  });
});

describe('설정을 바꾸면 같은 입력을 다시 계산한다 (옵션별 화면 값 = 엔진 값, T2.6)', () => {
  it('진태양시 미적용: 15:20 시주가 癸未(사주 시계 14:47)에서 甲申으로', () => {
    const birth = input(15, 20);
    useBirthInputStore.getState().setEntry({ input: birth, placeCode: '11110' });
    expect(ganji(shownResult(), 'hour')).toBe('癸未');
    useCalcSettingsStore.getState().setTrueSolarTime('off');
    expect(ganji(shownResult(), 'hour')).toBe('甲申');
    expect(shownResult()).toEqual(engineResult(birth));
    expect(appliedSettings(shownResult().options).differsFromDefault).toBe(true);
  });

  it('야자시: 23:40(사주 시계 23:07)은 일주를 넘기지 않는다', () => {
    const birth = input(23, 40);
    useBirthInputStore.getState().setEntry({ input: birth, placeCode: '11110' });
    const jeong = shownResult();
    useCalcSettingsStore.getState().setJasiRule('yaJasi');
    const ya = shownResult();
    expect(ya).toEqual(engineResult(birth));
    expect(ganji(ya, 'day')).not.toBe(ganji(jeong, 'day'));
    expect(ganji(ya, 'hour')).toBe(ganji(jeong, 'hour'));
  });

  it('사령파와 기본값으로: 프로파일 이름·다름 표시가 따라 바뀐다', () => {
    useBirthInputStore.getState().setEntry({ input: input(15, 20), placeCode: '11110' });
    useCalcSettingsStore.getState().setProfile('saryeong');
    expect(appliedSettings(shownResult().options)).toMatchObject({
      profileTitle: '사령파 (연해자평 계열)',
      differsFromDefault: true,
    });
    useCalcSettingsStore.getState().reset();
    expect(appliedSettings(shownResult().options)).toEqual({
      profileTitle: '기본 프로파일',
      timeRules: '자시 정자시 · 진태양시 경도 보정',
      differsFromDefault: false,
    });
    // 배우자 별을 끄면 계산은 같고 적용 설정 줄에만 덧붙는다 (T8.4)
    expect(appliedSettings(shownResult().options, false)).toEqual({
      profileTitle: '기본 프로파일',
      timeRules: '자시 정자시 · 진태양시 경도 보정 · 관계 풀이 배우자 별 끔',
      differsFromDefault: true,
    });
  });
});
