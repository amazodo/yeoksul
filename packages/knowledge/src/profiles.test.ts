import { describe, expect, it } from 'vitest';

import { getSchoolProfile, listSchoolProfiles } from './profiles';
import {
  DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
  DEFAULT_EOKBU_YONGSIN_VARIANT,
  DEFAULT_GYEOKGUK_SELECTION_VARIANT,
  DEFAULT_HIDDEN_STEMS_VARIANT,
  DEFAULT_SCHOOL_PROFILE_ID,
  DEFAULT_TWELVE_STAGES_VARIANT,
  DEFAULT_YANGIN_VARIANT,
  DEFAULT_YONGSIN_ROLES_VARIANT,
} from './schema/constants';
import { getJudgmentRows } from './judgments';
import { getTableRows } from './tables';

describe('기본 학파 프로파일 (T0.11)', () => {
  const profile = getSchoolProfile();

  it('기본 프로파일 ID로 찾고, 없는 프로파일은 오류를 낸다', () => {
    expect(profile.id).toBe(DEFAULT_SCHOOL_PROFILE_ID);
    expect(() => getSchoolProfile('no-such-profile')).toThrow('학파 프로파일을 찾을 수 없습니다');
  });

  it('설정값이 PRD 6.1·확정 결정 사항과 같다 (용신·강약·특수 구조는 T7.4·T8.3 자문 전 기본값)', () => {
    expect(profile.settings).toEqual({
      jasiRule: 'jeongJasi',
      trueSolarTime: 'longitude',
      yongsin: {
        primary: 'eokbu',
        alsoShow: ['johu'],
        expertOnly: ['gyeokguk'],
        diseaseHuisin: 'month',
        balanced: 'leaning',
        borderOutput: 'bigeop',
      },
      gyeokgukBasis: 'tugan',
      sinsal: { display: 'reference', basis: 'day', showAlternateBasis: true },
      gongmang: { basis: 'day', showAlternateBasis: true },
      elementDistribution: { hiddenStems: 'main-first' },
      strength: { monthBasis: 'main', border: 'day-root', roots: 'basic', combinations: 'none' },
      special: {
        boundRoots: false,
        falseFollow: true,
        followChild: 'ratio',
        followStrong: 'month',
        hwagi: 'season',
        jeonwang: 'no-wealth',
        jeonwangYongsin: 'output',
        heldYongsin: 'tentative',
      },
    });
  });

  it('고른 테이블 변형이 엔진 기본값 상수와 같다', () => {
    expect(profile.tableVariants).toEqual({
      'hidden-stems': DEFAULT_HIDDEN_STEMS_VARIANT,
      'twelve-stages': DEFAULT_TWELVE_STAGES_VARIANT,
      'branch-destructions': DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
      'sinsal-yangin': DEFAULT_YANGIN_VARIANT,
      'yongsin-roles': DEFAULT_YONGSIN_ROLES_VARIANT,
      'eokbu-yongsin': DEFAULT_EOKBU_YONGSIN_VARIANT,
      'gyeokguk-selection': DEFAULT_GYEOKGUK_SELECTION_VARIANT,
    });
  });

  it('고른 테이블 변형이 실제 데이터에 있다', () => {
    const { tableVariants } = profile;
    expect(getTableRows('hidden-stems', tableVariants['hidden-stems'])).not.toHaveLength(0);
    expect(getTableRows('twelve-stages', tableVariants['twelve-stages'])).not.toHaveLength(0);
    expect(
      getTableRows('branch-destructions', tableVariants['branch-destructions']),
    ).not.toHaveLength(0);
    expect(getTableRows('sinsal-yangin', tableVariants['sinsal-yangin'])).not.toHaveLength(0);
    expect(getJudgmentRows('yongsin-roles', tableVariants['yongsin-roles'])).not.toHaveLength(0);
    expect(getJudgmentRows('eokbu-yongsin', tableVariants['eokbu-yongsin'])).not.toHaveLength(0);
    expect(
      getJudgmentRows('gyeokguk-selection', tableVariants['gyeokguk-selection']),
    ).not.toHaveLength(0);
  });

  it('출처가 있고, 용신 기본값의 최종 확정 조건(Q3)을 남긴다', () => {
    expect(profile.sources.length).toBeGreaterThan(0);
    expect(profile.note).toContain('Q3');
  });
});

describe('사령파 프로파일 (T2.6)', () => {
  const base = getSchoolProfile();
  const saryeong = getSchoolProfile('saryeong');

  it('목록은 기본 프로파일이 맨 앞이다', () => {
    expect(listSchoolProfiles().map((profile) => profile.id)).toEqual(['default', 'saryeong']);
  });

  it('기본과 다른 것은 격국 취격·강약 득령(사령)·오행 분포(일수 비율)·지장간 표(연해자평)뿐이다', () => {
    expect(saryeong.settings).toEqual({
      ...base.settings,
      gyeokgukBasis: 'saryeong',
      elementDistribution: { hiddenStems: 'day-ratio' },
      strength: { ...base.settings.strength, monthBasis: 'saryeong' },
    });
    expect(saryeong.tableVariants).toEqual({
      ...base.tableVariants,
      'hidden-stems': 'yeonhae-japyeong',
    });
  });

  it('학파 구분(SJ-P18)과 월률분야지도(SJ-P17)를 출처로 둔다', () => {
    expect(saryeong.sources.map((source) => source.id)).toEqual(['SJ-P18', 'SJ-P17']);
  });
});
