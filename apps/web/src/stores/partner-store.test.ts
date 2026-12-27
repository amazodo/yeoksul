/**
 * 궁합 상대의 저장소 (T10.5, FR-GH-09): 내 입력·결과 화면의 시계를 건드리지 않고, 브라우저에 남기지 않고,
 * 계산 설정이 바뀌면 두 사람을 같은 설정으로 다시 계산한다.
 */
import { KOREA_TIME_ZONE, type BirthInput } from '@yeoksul/engine';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { viewedTimeZone } from '@/features/saju/viewed-place';

import { useBirthInputStore } from './birth-input-store';
import { useCalcSettingsStore } from './calc-settings-store';
import { usePartnerStore } from './partner-store';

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

const MINE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 해외에서 태어난 상대. 시간대 표는 내용이 같아도 다른 객체라, 시계가 바뀌면 드러난다 */
const PARTNER: BirthInput = {
  date: { calendar: 'solar', year: 1988, month: 3, day: 12 },
  time: { known: true, hour: 15, minute: 20 },
  sex: 'male',
  place: {
    region: 'overseas',
    name: '미국 · Chicago',
    country: 'US',
    zoneId: 'America/Chicago',
    longitude: -87.63,
    timeZone: { ...KOREA_TIME_ZONE },
  },
};

/** 지금 계산 결과가 쓴 설정 */
function optionsOf(store: typeof usePartnerStore | typeof useBirthInputStore) {
  const outcome = store.getState().calculation?.outcome;
  return outcome?.ok === true ? outcome.result.options : null;
}

beforeEach(() => {
  memory.clear();
  useCalcSettingsStore.getState().reset();
  useBirthInputStore.getState().setEntry({ input: MINE, placeCode: '11110' });
});

describe('궁합 상대 저장소', () => {
  it('상대를 넣어도 내 입력과 결과 화면의 시계는 그대로다', () => {
    const before = useBirthInputStore.getState();
    usePartnerStore.getState().setEntry({ input: PARTNER, placeCode: '' });
    expect(usePartnerStore.getState().calculation?.outcome.ok).toBe(true);
    expect(useBirthInputStore.getState().entry).toBe(before.entry);
    expect(useBirthInputStore.getState().calculation).toBe(before.calculation);
    expect(viewedTimeZone()).toBe(KOREA_TIME_ZONE);
  });

  it('계산 설정을 바꾸면 두 사람을 같은 설정으로 다시 계산한다', () => {
    usePartnerStore.getState().setEntry({ input: PARTNER, placeCode: '' });
    useCalcSettingsStore.getState().setTrueSolarTime('off');
    expect(optionsOf(usePartnerStore)?.trueSolarTime).toBe('off');
    expect(optionsOf(usePartnerStore)).toEqual(optionsOf(useBirthInputStore));
  });

  it('상대의 정보는 브라우저 저장소에 남지 않는다', () => {
    usePartnerStore.getState().setEntry({ input: PARTNER, placeCode: '' });
    useCalcSettingsStore.getState().setTrueSolarTime('off');
    const stored = [...memory].flat().join(' ');
    expect(stored).toContain('trueSolarTime');
    expect(stored).not.toMatch(/1988|Chicago|미국|birth|partner/u);
  });
});
