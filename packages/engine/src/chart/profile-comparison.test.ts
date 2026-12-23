/**
 * 학파 프로파일 비교 (T3.8, FR-YS-06): 기본(투간·본기)과 사령파 프로파일을 같은 원국에 나란히 적용한다.
 */
import { getSchoolProfile } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { aspectValueOf, compareProfiles } from './profile-comparison';

/** 간지 두 글자 → 간지 */
function g(text: string): Ganji {
  const index = ganjiIndex(text.charAt(0) as Ganji['stem'], text.charAt(1) as Ganji['branch']);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 己 申월 (T3.6 투간·사령 사례): 투간은 壬 정재, 사령은 일수에 따라 戊·庚 */
const PILLARS: FourPillars = { year: g('甲子'), month: g('壬申'), day: g('己巳'), hour: null };

describe('기본·사령파 프로파일 비교', () => {
  it('프로파일을 지정하지 않으면 모든 프로파일을 기본 프로파일부터 낸다', () => {
    const { judgments } = compareProfiles(PILLARS);
    expect(judgments.map((item) => item.profileId)).toEqual(['default', 'saryeong']);
  });

  it('절입 3일이면 사령파는 월겁(戊 사령)으로 격을 잡아 격국이 갈린다', () => {
    const result = compareProfiles(PILLARS, undefined, { elapsedDaysInMonth: 3, half: 'early' });
    const [base, saryeong] = result.judgments;
    expect(base?.gyeokguk).toMatchObject({ gyeokguk: 'jeongjae', basis: 'tugan' });
    expect(saryeong?.gyeokguk).toMatchObject({ gyeokguk: 'geollok', basis: 'saryeong' });
    expect(saryeong?.strength.monthBasis).toBe('saryeong');
    expect(result.differences).toContain('gyeokguk');
  });

  it('절입 20일이면 사령파 격은 상관(庚 사령)', () => {
    const result = compareProfiles(PILLARS, undefined, { elapsedDaysInMonth: 20, half: 'late' });
    expect(result.judgments[1]?.gyeokguk.gyeokguk).toBe('sanggwan');
  });

  it('시점을 모르면 사령파도 투간·본기로 돌아가 결과가 같다', () => {
    const result = compareProfiles(PILLARS);
    expect(result.judgments[1]?.gyeokguk.basis).toBe('tugan');
    expect(result.differences).toEqual([]);
  });

  it('조후 용신은 프로파일과 상관없이 같다', () => {
    const result = compareProfiles(PILLARS, undefined, { elapsedDaysInMonth: 3, half: 'early' });
    const johu = result.judgments.map((item) =>
      item.yongsin.johu.primary.map((stem) => stem.stem).join(''),
    );
    expect(new Set(johu).size).toBe(1);
  });

  it('프로파일 하나만 넘기면 차이가 없다', () => {
    const result = compareProfiles(PILLARS, [getSchoolProfile('saryeong')], {
      elapsedDaysInMonth: 3,
      half: 'early',
    });
    expect(result.judgments).toHaveLength(1);
    expect(result.differences).toEqual([]);
  });

  it('비교 항목 값: 강약 단계, 억부 용신 오행(또는 보류 이름), 관계, 격 이름', () => {
    const [base] = compareProfiles(PILLARS).judgments;
    if (base === undefined) throw new Error('판단 없음');
    expect(aspectValueOf(base, 'strength')).toBe(base.strength.level);
    expect(aspectValueOf(base, 'relation')).toBe(base.yongsin.relation);
    expect(aspectValueOf(base, 'gyeokguk')).toBe('jeongjae');
  });
});
