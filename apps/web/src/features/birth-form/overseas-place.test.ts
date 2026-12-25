import { resolveLocalTime } from '@yeoksul/engine';
import { beforeAll, describe, expect, it } from 'vitest';

import { EMPTY_BIRTH_FORM_VALUES, formValuesOf, type BirthFormValues } from './form-values';
import { OVERSEAS_MESSAGES as M, offsetChoices, offsetText } from './overseas-place';
import { birthFormIssues, birthFormSchema } from './schema';
import { loadWorldZones, loadedWorldZones } from './world-zones';

/** 뉴욕에서 태어난 바른 폼 값 */
const NEW_YORK: BirthFormValues = {
  ...EMPTY_BIRTH_FORM_VALUES,
  year: '1990',
  month: '6',
  day: '15',
  hour: '14',
  minute: '30',
  sex: 'female',
  placeRegion: 'overseas',
  country: 'US',
  zoneId: 'America/New_York',
  longitude: '74.01',
  longitudeSide: 'W',
};

/** 오류를 '칸: 메시지' 목록으로 */
function issueList(values: BirthFormValues): string[] {
  return birthFormIssues(values).map((issue) => `${issue.path}: ${issue.message}`);
}

describe('해외 출생지 (FR-IN-05, T6.4)', () => {
  it('시간대 묶음을 받기 전에는 받는 중이라고 알린다', () => {
    expect(loadedWorldZones()).toBeNull();
    expect(issueList(NEW_YORK)).toEqual([`country: ${M.loading}`]);
  });

  describe('묶음을 받은 뒤', () => {
    beforeAll(async () => {
      await loadWorldZones();
    });

    it('나라·시간대·경도를 칸마다 확인한다', () => {
      expect(issueList({ ...NEW_YORK, country: '', zoneId: '' })).toEqual([
        `country: ${M.country}`,
      ]);
      expect(issueList({ ...NEW_YORK, zoneId: 'Asia/Tokyo' })).toEqual([`zoneId: ${M.zone}`]);
      expect(issueList({ ...NEW_YORK, longitude: '200' })).toEqual([`longitude: ${M.longitude}`]);
      expect(issueList({ ...NEW_YORK, longitude: '-74' })).toEqual([`longitude: ${M.longitude}`]);
      expect(issueList(NEW_YORK)).toEqual([]);
    });

    it('통과하면 그 시간대 표와 서경(−) 경도로 계산 입력을 만들고, 국내 코드는 비운다', () => {
      const result = birthFormSchema.parse(NEW_YORK);
      expect(result.placeCode).toBe('');
      expect(result.input.place).toMatchObject({
        region: 'overseas',
        name: '미국 · New York',
        country: 'US',
        zoneId: 'America/New_York',
        longitude: -74.01,
      });
      const place = result.input.place;
      if (place.region !== 'overseas') throw new Error('해외 출생지가 아닙니다');
      expect(place.timeZone.id).toBe('America/New_York');
    });

    it('당시 표준시를 직접 정하면 서머타임 없는 고정 오프셋, 고치기로 돌아오면 그대로', () => {
      const result = birthFormSchema.parse({ ...NEW_YORK, offsetOverride: '-300' });
      const place = result.input.place;
      if (place.region !== 'overseas') throw new Error('해외 출생지가 아닙니다');
      expect(place.timeZone.id).toBe('UTC−05:00');
      const summer = resolveLocalTime(
        { year: 1990, month: 6, day: 15, hour: 14, minute: 30 },
        place.timeZone,
      );
      expect(summer.ok && summer.value.offsetSeconds).toBe(-18_000);
      expect(formValuesOf(result.input, result.placeCode)).toEqual({
        ...NEW_YORK,
        offsetOverride: '-300',
      });
    });

    it('고치기로 돌아오면 해외 칸이 그대로다', () => {
      const result = birthFormSchema.parse(NEW_YORK);
      expect(formValuesOf(result.input, result.placeCode)).toEqual(NEW_YORK);
    });
  });
});

describe('직접 정하는 표준시 목록', () => {
  it('UTC−12:00부터 UTC+14:00까지 15분 간격', () => {
    const choices = offsetChoices();
    expect(choices[0]).toBe(-720);
    expect(choices.at(-1)).toBe(840);
    expect(choices).toContain(345);
    expect(offsetText(-720)).toBe('UTC−12:00');
    expect(offsetText(345)).toBe('UTC+05:45');
    expect(offsetText(0)).toBe('UTC+00:00');
  });
});
