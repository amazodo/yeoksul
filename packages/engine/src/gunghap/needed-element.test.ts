import {
  FIVE_ELEMENTS,
  getSchoolProfile,
  type FiveElement,
  type NeededElementGrade,
} from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { profileJudgmentOf } from '../chart/profile-comparison';
import type { EokbuJudgment } from '../chart/special-structures';
import { stemAttributes } from '../ganji/attributes';
import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import {
  abundantElementsOf,
  comparableYongsinOf,
  neededElementFitOf,
  neededElementGradeOf,
} from './needed-element';

/** '연 월 일 시' → 네 기둥. 셋만 적으면 시각 모름 */
function chart(text: string): FourPillars {
  const [year, month, day, hour] = text.split(' ').map((pair) => {
    const index = ganjiIndex(pair.charAt(0) as Ganji['stem'], pair.charAt(1) as Ganji['branch']);
    if (index === undefined) throw new Error(`없는 간지: ${pair}`);
    return ganjiAt(index);
  });
  if (!year || !month || !day) throw new Error(`기둥이 모자랍니다: ${text}`);
  return { year, month, day, hour: hour ?? null };
}

/** 기본 유파의 억부 판단 */
function eokbuOf(pillars: FourPillars): EokbuJudgment {
  return profileJudgmentOf(pillars, getSchoolProfile()).yongsin.eokbu;
}

/** 다섯 오행의 등급 */
function gradesOf(dayElement: FiveElement, needed: FiveElement) {
  return Object.fromEntries(
    FIVE_ELEMENTS.map((element) => [element, neededElementGradeOf(dayElement, needed, element)]),
  ) as Record<FiveElement, NeededElementGrade>;
}

describe('필요한 기운 등급', () => {
  it('『命理探原』의 두 예와 같다', () => {
    // 木盛宜金: 金 尽美, 土 亦佳, 火 较次, 水·木 无取
    expect(gradesOf('wood', 'metal')).toEqual({
      metal: 'fills',
      earth: 'supports',
      fire: 'assists',
      water: 'none',
      wood: 'none',
    });
    // 金刚喜火: 火 尽美, 木 亦佳, 水 较次, 金·土 无取
    expect(gradesOf('metal', 'fire')).toEqual({
      fire: 'fills',
      wood: 'supports',
      water: 'assists',
      metal: 'none',
      earth: 'none',
    });
  });

  it('용신을 낳는 오행이라도 방향이 반대면 none이다', () => {
    // 신약한 木의 용신이 水(인성)면 金(관살)은 水를 낳지만 木을 누른다
    expect(gradesOf('wood', 'water')).toEqual({
      water: 'fills',
      wood: 'assists',
      metal: 'none',
      fire: 'none',
      earth: 'none',
    });
    // 신강한 木의 용신이 火(식상)면 木(비겁)은 火를 낳지만 이미 센 기운이다
    expect(gradesOf('wood', 'fire').wood).toBe('none');
  });
});

describe('상대에게 많은 오행', () => {
  it('가장 많은 오행을 내고, 같으면 모두 낸다', () => {
    expect(abundantElementsOf(chart('癸亥 乙卯 丁未 壬寅'))).toEqual([
      { element: 'wood', count: 3 },
      { element: 'water', count: 3 },
    ]);
  });

  it('세 글자가 되는 오행이 없으면 빈 배열이다', () => {
    expect(abundantElementsOf(chart('甲戌 甲戌 壬午 辛亥'))).toEqual([]);
  });

  it('시각을 모르면 여섯 글자로 센다', () => {
    expect(abundantElementsOf(chart('甲子 丙寅 甲子'))).toEqual([{ element: 'wood', count: 3 }]);
  });
});

describe('비교에 쓰는 용신', () => {
  const partner = chart('辛酉 丁酉 辛丑 戊戌');

  it('판단을 보류한 사주는 잠정 용신이 있어도 쓰지 않는다', () => {
    const held = eokbuOf(chart('丙午 甲午 丙午 甲午'));
    expect(held.status).toBe('held');
    expect(neededElementFitOf('fire', held, partner)).toBeNull();
  });

  it('전왕 순세 용신은 쓰지 않는다', () => {
    const base = eokbuOf(chart('癸亥 乙卯 丁未 壬寅'));
    if (base.status === 'held') throw new Error('억부 용신이 있어야 한다');
    expect(comparableYongsinOf(base)).toBe('metal');
    expect(comparableYongsinOf({ ...base, special: [] })).toBeNull();
  });

  it('단정하지 않은 중화 사주는 null이다', () => {
    const base = eokbuOf(chart('癸亥 乙卯 丁未 壬寅'));
    if (base.status === 'held') throw new Error('억부 용신이 있어야 한다');
    expect(comparableYongsinOf({ ...base, status: 'undecided', roles: [] })).toBeNull();
  });

  it('경계 사주는 provisional을 넘긴다', () => {
    const mine = chart('乙丑 己丑 乙亥 丁亥');
    const fit = neededElementFitOf(stemAttributes(mine.day.stem).element, eokbuOf(mine), partner);
    expect(fit).toEqual({
      needed: 'wood',
      provisional: true,
      abundant: [{ element: 'metal', count: 4, grade: 'none' }],
    });
  });
});
