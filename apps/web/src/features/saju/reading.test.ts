import {
  SINSAL_KINDS,
  analyzeChart,
  calculateSaju,
  ganjiAt,
  ganjiIndex,
  type BirthInput,
  type Ganji,
} from '@yeoksul/engine';
import {
  EXTENDED_SINSAL_IDS,
  listSchoolProfiles,
  TEN_GODS,
  TWELVE_STAGES,
} from '@yeoksul/knowledge';
import { GLOSSARIES } from '@yeoksul/knowledge/glossary';
import { describe, expect, it } from 'vitest';

import { branchDetailRows, stemDetailRows, type ChartDetailRow } from './chart-details';
import { glossaryEntry, withoutSourceTalk } from './glossary';
import { withSubject, withTopic } from './particles';
import {
  extendedSinsalUses,
  gongmangLines,
  letterUses,
  relationLines,
  relationUses,
  sinsalUses,
  sinsalWhere,
  stageUses,
} from './reading';
import { structureLines } from './summary';

const SEOUL = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;

/** 원국표 칸 순서(시·일·월·연)로 줄 글자를 펼친다. 모르는 칸은 '-' */
function rowText(row: ChartDetailRow): string {
  const cells = (['hour', 'day', 'month', 'year'] as const).map((p) => row.cells.get(p) ?? '-');
  return `${row.label}: ${cells.join(' ')}`;
}

/** 양력 입력으로 4주와 분석 */
function chartOf(year: number, month: number, day: number, time: [number, number] | null) {
  const input: BirthInput = {
    date: { calendar: 'solar', year, month, day },
    time: time === null ? { known: false } : { known: true, hour: time[0], minute: time[1] },
    sex: 'female',
    place: SEOUL,
  };
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  return { pillars: outcome.result.pillars, analysis: analyzeChart(outcome.result.pillars) };
}

describe('원국 풀이 문장 (T1.15)', () => {
  it('조사는 한자 괄호 앞 한글로 고른다', () => {
    expect([
      withSubject('화(火)·토(土)'),
      withSubject('금(金)'),
      withTopic('수(水)'),
      withTopic('목(木)'),
    ]).toEqual(['화(火)·토(土)가', '금(金)이', '수(水)는', '목(木)은']);
  });

  it('구조 요약은 셀 수 있는 사실만: 1990-05-15 14:30', () => {
    const { pillars, analysis } = chartOf(1990, 5, 15, [14, 30]);
    expect(structureLines(pillars, analysis)).toEqual([
      '일간은 庚(경) — 양의 금(金)입니다. 십신은 모두 이 일간을 기준으로 정합니다.',
      '오행은 금(金)이 3글자로 가장 많고, 목(木)은 없습니다 (천간·지지 기준, 지장간 제외).',
      '십신 묶음 (일간을 뺀 7글자, 지지는 정기 기준): 비겁 2 · 식상 1 · 재성 0 · 관성 2 · 인성 2. 재성은 없습니다.',
    ]);
  });

  it('글자의 뜻: 일간 다음 십신 순서로 자리 모음', () => {
    const { analysis } = chartOf(1990, 5, 15, [14, 30]);
    expect(letterUses(analysis).map((use) => `${use.glossaryId}: ${use.where.join(', ')}`)).toEqual(
      [
        'ilgan: 일간 庚',
        'bigyeon: 연간 庚',
        'geopjae: 월간 辛',
        'sanggwan: 시간 癸',
        'pyeongwan: 월지 巳(정기 丙)',
        'jeonggwan: 연지 午(정기 丁)',
        'pyeonin: 일지 辰(정기 戊)',
        'jeongin: 시지 未(정기 己)',
      ],
    );
    expect(stageUses(analysis).map((use) => `${use.glossaryId} ${use.where.join(',')}`)).toEqual([
      'unseong-mogyok 연지 午',
      'unseong-jangsaeng 월지 巳',
      'unseong-yang 일지 辰',
      'unseong-gwandae 시지 未',
    ]);
  });

  it('합·충·형과 공망·신살 자리: 2024-02-04 시각 모름', () => {
    const { analysis } = chartOf(2024, 2, 4, null);
    expect(relationLines(analysis).map((line) => line.text)).toEqual([
      '연간 癸 · 일간 戊: 천간합 → 화(火)',
      '연지 卯 · 일지 戌: 육합 → 화(火)',
      '월지 丑 · 일지 戌: 형',
    ]);
    expect(gongmangLines(analysis)).toEqual([
      '일주 기준 공망 辰巳: 원국에 없음',
      '연주 기준 공망 辰巳: 원국에 없음',
    ]);
    expect(analysis.sinsal.map((item) => `${item.kind} ${sinsalWhere(item)}`)).toEqual([
      'cheoneul-gwiin 월지 (일간·일지 기준)',
      'cheoneul-gwiin 연지 (연간·연지 기준)',
      'dohwa 연지 (일간·일지 기준)',
      'goegang 일주 (기둥 자체)',
    ]);
  });

  it('풀이에 쓰는 모든 용어가 출처 있는 용어집 항목을 가진다 (PRD 7.1)', () => {
    const ids = [
      'ilgan',
      'jijanggan',
      'gongmang',
      'sinsal',
      ...TEN_GODS,
      ...TWELVE_STAGES.map((stage) => `unseong-${stage}`),
      ...SINSAL_KINDS,
      ...EXTENDED_SINSAL_IDS,
      'sibi-sinsal',
      ...['yukhap', 'chung', 'hyeong', 'pa', 'hae', 'cheongan-hap', 'samhap', 'banghap'],
    ];
    const missingSources = ids.filter((id) => glossaryEntry(id).sources.length === 0);
    expect(missingSources).toEqual([]);
  });

  it('전문가 원국표 줄: 십신·지장간(여기·중기·정기)·12운성, 1990-05-15 14:30', () => {
    const { analysis } = chartOf(1990, 5, 15, [14, 30]);
    expect([...stemDetailRows(analysis), ...branchDetailRows(analysis)].map(rowText)).toEqual([
      '십신: 상관 일간 겁재 비견',
      '십신: 정인 편인 편관 정관',
      '지장간: 丁乙己 乙癸戊 戊庚丙 丙己丁',
      '12운성: 관대 양 장생 목욕',
    ]);
  });

  it('시각 모름이면 시주 칸이 비고, 같은 용어는 한 항목으로 묶인다: 2024-02-04', () => {
    const { analysis } = chartOf(2024, 2, 4, null);
    expect(stemDetailRows(analysis).map(rowText)).toEqual(['십신: - 일간 정관 정재']);
    expect(sinsalUses(analysis).map((use) => `${use.glossaryId}: ${use.where.join(', ')}`)).toEqual(
      [
        'cheoneul-gwiin: 월지 (일간·일지 기준), 연지 (연간·연지 기준)',
        'dohwa: 연지 (일간·일지 기준)',
        'goegang: 일주 (기둥 자체)',
      ],
    );
    expect(relationUses(analysis).map((use) => use.glossaryId)).toEqual([
      'cheongan-hap',
      'yukhap',
      'hyeong',
    ]);
  });

  it('신살 2군 (T2.3): 2024-02-04 시각 모름 — 癸卯·乙丑·戊戌', () => {
    // 일지 戌(寅午戌): 천살 丑 / 연지 卯(亥卯未): 천살 戌·월살 丑, 방합 寅卯辰의 과숙 丑
    // 연간 癸: 문창 卯(연지 자신) / 일주 戊戌: 십악대패 (녹 巳가 甲午旬 공망 辰巳)
    const { analysis } = chartOf(2024, 2, 4, null);
    expect(extendedSinsalUses(analysis).map(useLine)).toEqual([
      'cheonsal: 월지 (일간·일지 기준), 일지 (연간·연지 기준)',
      'wolsal: 월지 (연간·연지 기준)',
      'gwasuk: 월지 (연간·연지 기준)',
      'munchang-gwiin: 연지 (연간·연지 기준)',
      'sibak-daepae: 일주 (기둥 자체) [근거 한 곳]',
    ]);
  });

  it('신살 2군 (T2.3): 1990-05-15 14:30 — 庚午·辛巳·庚辰·癸未, 천덕·월덕은 천간 자리', () => {
    // 巳월: 천덕 辛(월간), 월덕 庚(巳酉丑 → 연간·일간)
    const { analysis } = chartOf(1990, 5, 15, [14, 30]);
    expect(extendedSinsalUses(analysis).map(useLine)).toEqual([
      'geopsal: 월지 (일간·일지 기준)',
      'jaesal: 연지 (일간·일지 기준)',
      'cheonsal: 시지 (일간·일지 기준)',
      'wolsal: 일지 (연간·연지 기준)',
      'mangsin: 월지 (연간·연지 기준)',
      'banan: 시지 (연간·연지 기준)',
      'cheondeok-gwiin: 월간 (월지 기준) [근거 한 곳]',
      'woldeok-gwiin: 연간·일간 (월지 기준)',
      'gojin: 월지 (일간·일지 기준)',
      'gwasuk: 일지 (연간·연지 기준)',
      'sibak-daepae: 일주 (기둥 자체) [근거 한 곳]',
    ]);
  });
});

/** 용어 묶음 한 줄 ('glossaryId: 자리, 자리 [표시]') */
function useLine(use: { glossaryId: string; where: readonly string[]; notice?: string }): string {
  const notice = use.notice === undefined ? '' : ` [${use.notice}]`;
  return `${use.glossaryId}: ${use.where.join(', ')}${notice}`;
}

describe('반합 줄 (T2.2)', () => {
  /** 간지 두 글자 → 간지 */
  function g(text: string): Ganji {
    const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
    const index = ganjiIndex(stem, branch);
    if (index === undefined) throw new Error(`없는 간지: ${text}`);
    return ganjiAt(index);
  }

  it('반합은 오행과 함께 적고, 왕지가 없으면 그 사실도 적는다 (己未 己巳 丁未 辛丑)', () => {
    const analysis = analyzeChart({
      year: g('己未'),
      month: g('己巳'),
      day: g('丁未'),
      hour: g('辛丑'),
    });
    expect(relationLines(analysis).map((line) => line.text)).toContain(
      '월지 巳 · 시지 丑: 반합 → 금(金) (왕지 없음)',
    );
    expect(relationUses(analysis).map((use) => use.glossaryId)).toContain('banhap');
    expect(glossaryEntry('banhap').term).toBe('반합');
  });
});

describe('근거를 숨길 때의 전문가 설명 (T17.1)', () => {
  it('괄호로 단 출처와 원문은 떼고, 책 이야기인 문장은 뺀다', () => {
    expect(
      withoutSourceTalk(
        '寅월 丁으로 찾는다("正月生者見丁"). 고법은 연지를, 신법은 일지를 기준으로 본다(SJ-P07). 표는 DV-D17 한 곳에 근거한다. 『삼명통회』는 다르게 적는다. 산출표 근거가 한 곳뿐이다.',
      ),
    ).toBe('寅월 丁으로 찾는다. 고법은 연지를, 신법은 일지를 기준으로 본다.');
  });

  it('용어집의 전문가 설명에 책 이름과 자료 ID가 남지 않는다', () => {
    const entries = GLOSSARIES.flatMap((document) => document.entries);
    const texts = entries.map((entry) => withoutSourceTalk(entry.expert));
    expect(texts.length).toBeGreaterThan(100);
    expect(texts.filter((text) => /[A-Z]{2}-[A-Z]\d+|[『「]|\(\)|\s{2}/u.test(text))).toEqual([]);
    // 책 이야기뿐이라 통째로 빠지는 설명은 하나다 (쉬운 설명은 늘 보인다)
    expect(entries.filter((_, index) => texts[index] === '').map((entry) => entry.id)).toEqual([
      'eumchak-yangcha',
    ]);
  });

  it('학파 프로파일의 설명에 책 이름과 작업 번호, 검수 형편이 남지 않는다', () => {
    const texts = listSchoolProfiles().map((profile) =>
      withoutSourceTalk(profile.description ?? ''),
    );
    expect(texts.every((text) => text.length > 0)).toBe(true);
    expect(texts.filter((text) => /[『「]|T\d+\.\d|검수|자문/u.test(text))).toEqual([]);
  });
});
