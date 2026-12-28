/**
 * 이름과 함께 볼 사람들의 저장소 (T11.9·T11.10): 앞에서 본 사주를 이름 주인으로 쓰고, 부모로 옮기거나 뺄 수 있다.
 * 브라우저에 남기지 않고, 계산 설정이 바뀌면 다시 계산한다.
 */
import type { BirthInput } from '@yeoksul/engine';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useBirthInputStore } from './birth-input-store';
import { useCalcSettingsStore } from './calc-settings-store';
import { useNamingPeopleStore } from './naming-people-store';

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

/** 서울에서 태어난 사람 */
function entryOf(year: number, sex: BirthInput['sex']) {
  const input: BirthInput = {
    date: { calendar: 'solar', year, month: 5, day: 15 },
    time: { known: true, hour: 14, minute: 30 },
    sex,
    place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
  };
  return { input, placeCode: '11110' };
}

const VIEWED = entryOf(1990, 'female');
const store = () => useNamingPeopleStore.getState();

beforeEach(() => {
  memory.clear();
  useCalcSettingsStore.getState().reset();
  useNamingPeopleStore.setState(useNamingPeopleStore.getInitialState(), true);
  useBirthInputStore.getState().setEntry(VIEWED);
});

describe('이름과 함께 볼 사람들', () => {
  it('사람을 넣고 빼도 앞에서 본 사주는 그대로이고, 브라우저에 남지 않는다', () => {
    const before = useBirthInputStore.getState();
    store().setPerson('father', entryOf(1988, 'male'));
    expect(store().records.father?.calculation.outcome.ok).toBe(true);
    store().clearPerson('father');
    expect(store().records.father).toBeNull();
    expect(useBirthInputStore.getState().entry).toBe(before.entry);
    expect(useBirthInputStore.getState().calculation).toBe(before.calculation);
    expect([...memory.values()].join('')).not.toMatch(/1988|1990/);
  });

  it('앞에서 본 사주를 부모로 쓰면 이름 주인에서 빠지고, 이름 주인으로 되돌릴 수 있다', () => {
    store().assignViewed('mother');
    expect(store().records.mother?.entry).toBe(VIEWED);
    expect(store().releasedEntry).toBe(VIEWED);
    store().assignViewed('owner');
    expect(store().releasedEntry).toBeNull();
    expect(store().records.owner).toBeNull();
  });

  it('이름 주인을 빼면 앞에서 본 사주도 쓰지 않고, 새 사주를 보면 다시 쓴다', () => {
    store().clearPerson('owner');
    expect(store().releasedEntry).toBe(VIEWED);
    useBirthInputStore.getState().setEntry(entryOf(2000, 'male'));
    expect(store().releasedEntry).not.toBe(useBirthInputStore.getState().entry);
  });

  it('계산 설정이 바뀌면 넣은 사람들도 다시 계산한다', () => {
    store().setPerson('owner', entryOf(2020, 'female'));
    const before = store().records.owner;
    store().recalculate();
    expect(store().records.owner?.entry).toBe(before?.entry);
    expect(store().records.owner?.calculation).not.toBe(before?.calculation);
    expect([store().records.father, store().records.mother]).toEqual([null, null]);
  });
});
