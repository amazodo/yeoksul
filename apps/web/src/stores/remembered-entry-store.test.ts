/**
 * 이 기기에 기억하기 (T18.4, FR-IN-08): 켠 사람의 입력만 브라우저에 남기고, 다시 열면 폼과 같은 검사를 거쳐
 * 되살리며, 끄거나 지우면 바로 없앤다. 깨진 값과 저장이 막힌 브라우저도 본다.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { EMPTY_BIRTH_FORM_VALUES, type BirthFormValues } from '@/features/birth-form/form-values';
import { REMEMBERED_ENTRY_KEY } from '@/features/birth-form/remembered-entry';
import { birthFormSchema, type BirthFormResult } from '@/features/birth-form/schema';
import type * as WorldZones from '@/features/birth-form/world-zones';
import { loadWorldZones } from '@/features/birth-form/world-zones';

import { useBirthInputStore } from './birth-input-store';
import { useRememberedEntryStore } from './remembered-entry-store';

// 테스트는 node 환경이라 브라우저 저장소를 메모리로 흉내 낸다 (스토어를 불러오기 전에)
const memory = vi.hoisted(() => {
  const data = new Map<string, string>();
  const state = { data, blocked: false };
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (state.blocked) throw new Error('QuotaExceededError');
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true });
  return state;
});

// 시간대 묶음을 못 받는 때를 흉내 내려고 받는 함수만 감싼다 (평소에는 원래대로 받는다)
vi.mock('@/features/birth-form/world-zones', async (importOriginal) => {
  const original = await importOriginal<typeof WorldZones>();
  return { ...original, loadWorldZones: vi.fn(original.loadWorldZones) };
});

/** 1990-05-15 14:30 여 서울 종로구 */
const SEOUL: BirthFormValues = {
  ...EMPTY_BIRTH_FORM_VALUES,
  year: '1990',
  month: '5',
  day: '15',
  hour: '14',
  minute: '30',
  sex: 'female',
  placeCode: '1111000000',
};

/** 폼을 통과한 입력 */
function entryOf(values: BirthFormValues): BirthFormResult {
  return birthFormSchema.parse(values);
}

/** 해외: 1990-05-15 14:30 여 미국 시카고, 표준시를 직접 정함 */
const CHICAGO: BirthFormValues = {
  ...SEOUL,
  placeRegion: 'overseas',
  placeCode: '',
  country: 'US',
  zoneId: 'America/Chicago',
  longitude: '87.63',
  longitudeSide: 'W',
  offsetOverride: '-360',
};

/** 페이지를 새로 연 것처럼 메모리를 비우고 기억한 것을 읽는다 */
async function reopen() {
  useBirthInputStore.getState().clearEntry();
  useRememberedEntryStore.setState(useRememberedEntryStore.getInitialState(), true);
  await useRememberedEntryStore.getState().restore();
}

const remembered = () => useRememberedEntryStore.getState();
const birth = () => useBirthInputStore.getState();

beforeEach(async () => {
  await loadWorldZones();
  memory.data.clear();
  memory.blocked = false;
  await reopen();
});

describe('이 기기에 기억하기', () => {
  it('켜지 않으면 아무것도 남기지 않는다', async () => {
    remembered().keep(entryOf(SEOUL));
    expect(memory.data.size).toBe(0);
    expect(remembered()).toMatchObject({ restored: true, wanted: false, remembered: false });
    await reopen();
    expect(birth().entry).toBeNull();
  });

  it.each([
    ['국내 양력', SEOUL],
    ['대략의 시각', { ...SEOUL, timeApproximate: true }],
    ['시각 모름', { ...SEOUL, timeUnknown: true, hour: '', minute: '' }],
    ['때만 앎', { ...SEOUL, timeUnknown: true, timePeriod: 'dawn', hour: '', minute: '' }],
    ['음력 윤달', { ...SEOUL, calendar: 'lunar', isLeapMonth: true }],
    ['해외에서 직접 정한 표준시', CHICAGO],
  ] as const satisfies readonly (readonly [string, BirthFormValues])[])(
    '켜면 다시 열어도 같은 입력과 계산이 돌아온다: %s',
    async (_, values) => {
      const entry = entryOf(values);
      expect(remembered().setWanted(true)).toBe(true);
      expect(memory.data.size).toBe(0);
      remembered().keep(entry);
      expect(remembered().remembered).toBe(true);
      expect([...memory.data.keys()]).toEqual([REMEMBERED_ENTRY_KEY]);
      await reopen();
      expect(birth().entry).toEqual(entry);
      expect(birth().calculation?.outcome.ok).toBe(true);
      expect(remembered()).toMatchObject({ wanted: true, remembered: true, revision: 1 });
    },
  );

  it('때를 고르는 칸이 생기기 전에 남긴 입력도 그대로 읽는다 (T18.9)', async () => {
    const { timePeriod, ...before } = SEOUL;
    expect(timePeriod).toBe('');
    memory.data.set(REMEMBERED_ENTRY_KEY, JSON.stringify(before));
    await reopen();
    expect(birth().entry).toEqual(entryOf(SEOUL));
  });

  it('끄면 남긴 것을 바로 지우고, 보고 있는 사주는 그대로 둔다', () => {
    birth().setEntry(entryOf(SEOUL));
    remembered().setWanted(true);
    remembered().keep(entryOf(SEOUL));
    remembered().setWanted(false);
    expect(memory.data.size).toBe(0);
    expect(remembered()).toMatchObject({ wanted: false, remembered: false });
    expect(birth().entry).not.toBeNull();
  });

  it('지우면 남긴 것과 보고 있는 사주를 함께 비우고 폼을 새로 그리게 한다', () => {
    birth().setEntry(entryOf(SEOUL));
    remembered().setWanted(true);
    remembered().keep(entryOf(SEOUL));
    const { revision } = remembered();
    remembered().clear();
    expect(memory.data.size).toBe(0);
    expect(birth()).toMatchObject({ entry: null, calculation: null });
    expect(remembered()).toMatchObject({ wanted: false, remembered: false });
    expect(remembered().revision).toBe(revision + 1);
  });

  it.each([
    ['JSON이 아닌 글', '{"year":'],
    ['다른 모양', '[]'],
    ['빠진 칸', JSON.stringify({ year: '1990' })],
    ['없는 날짜', JSON.stringify({ ...SEOUL, month: '2', day: '30' })],
    ['목록에 없는 출생지', JSON.stringify({ ...SEOUL, placeCode: '9999999999' })],
  ])('깨졌거나 맞지 않는 값은 버리고 지운다: %s', async (_, text) => {
    memory.data.set(REMEMBERED_ENTRY_KEY, text);
    await reopen();
    expect(birth().entry).toBeNull();
    expect(remembered()).toMatchObject({ restored: true, wanted: false, remembered: false });
    expect(memory.data.size).toBe(0);
  });

  it('해외 시간대 목록을 못 받으면 지우지 않고 두었다가 다음에 되살린다', async () => {
    const entry = entryOf(CHICAGO);
    remembered().setWanted(true);
    remembered().keep(entry);
    vi.mocked(loadWorldZones).mockRejectedValueOnce(new Error('연결 끊김'));
    await reopen();
    expect(birth().entry).toBeNull();
    expect(remembered()).toMatchObject({ restored: true, remembered: true, revision: 0 });
    await reopen();
    expect(birth().entry).toEqual(entry);
  });

  it('읽는 사이 새로 넣은 사주는 덮어쓰지 않는다', async () => {
    remembered().setWanted(true);
    remembered().keep(entryOf(CHICAGO));
    birth().clearEntry();
    useRememberedEntryStore.setState(useRememberedEntryStore.getInitialState(), true);
    const restoring = remembered().restore();
    birth().setEntry(entryOf(SEOUL));
    await restoring;
    expect(birth().entry).toEqual(entryOf(SEOUL));
    expect(remembered()).toMatchObject({ restored: true, remembered: true, revision: 0 });
  });

  it('저장이 막힌 브라우저에서는 켜지지 않는다', () => {
    memory.blocked = true;
    expect(remembered().setWanted(true)).toBe(false);
    expect(remembered().wanted).toBe(false);
  });

  it('이미 기억한 사주는 바꾸기를 골랐을 때만 바꾼다 (다른 사람의 사주를 한 번 봐도 남는다)', async () => {
    const other = entryOf({ ...SEOUL, year: '1962' });
    remembered().setWanted(true);
    remembered().keep(entryOf(SEOUL));
    remembered().keep(other);
    await reopen();
    expect(birth().entry).toEqual(entryOf(SEOUL));
    expect(remembered().keptValues).toMatchObject({ year: '1990' });
    remembered().setReplacing(true);
    remembered().keep(other);
    expect(remembered()).toMatchObject({ replacing: false, keptValues: { year: '1962' } });
    await reopen();
    expect(birth().entry).toEqual(other);
  });

  it('새 입력을 남기지 못하면 앞서 남긴 것도 지운다 (옛 사주가 되살아나지 않게)', () => {
    remembered().setWanted(true);
    remembered().keep(entryOf(SEOUL));
    memory.blocked = true;
    remembered().setReplacing(true);
    remembered().keep(entryOf({ ...SEOUL, day: '16' }));
    expect(memory.data.size).toBe(0);
    expect(remembered().remembered).toBe(false);
  });
});
