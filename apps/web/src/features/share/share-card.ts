/**
 * 결과 이미지에 들어갈 내용 (T6.3, FR-SHARE-01): 풀이 네 줄(T18.7)·원국표·오행 분포·요약·주소·적용 설정·면책 문구.
 * 생년월일시·성별·출생지는 사용자가 넣기로 고를 때만 넣는다 (NFR-PRIV-01).
 * 이 모델은 그리기(draw-share-card.ts)와 떨어진 순수 데이터라 내용을 단위 테스트로 확인한다.
 */
import type { BirthInput, CalculationResult, ChartAnalysis } from '@yeoksul/engine';
import type { FiveElement } from '@yeoksul/knowledge';

import { appliedSettings } from '@/features/saju/applied-settings';
import { RESULT_TITLE } from '@/features/navigation/paths';
import { chartColumns, elementCounts, type ChartGlyph } from '@/features/saju/chart';
import { elementBalanceText, glyphWord } from '@/features/saju/easy-chart';
import { describeInput } from '@/features/saju/input-summary';
import {
  EASY_PILLAR_LABELS,
  YIN_YANG_LABELS,
  elementLabel,
  plainElementName,
} from '@/features/saju/labels';
import { withSubject, withTopic } from '@/features/saju/particles';
import { STRENGTH_LEVEL_LABELS } from '@/features/saju/yongsin-labels';
import { plainYongsinOf, type PlainRow } from '@/features/saju/yongsin-plain';
import { yongsinReportOf } from '@/features/saju/yongsin-view';
import { webfontText } from '@/lib/hanja-forms';
import { DISCLAIMER_TEXT, SERVICE_ADDRESS, SERVICE_NAME, SERVICE_TAGLINE } from '@/lib/site';
import type { ViewMode } from '@/stores/view-mode-store';

import type { ShareLine } from './share-lines';

/** 이미지의 글자 한 칸 */
export interface ShareGlyph {
  /** 한자 (웹폰트 자형) */
  readonly char: string;
  /** 전문가 모드는 독음 '경', 쉬운 모드는 빗댄 말 '무쇠' (T20.2) */
  readonly korean: string;
  /** 전문가 모드는 '양 · 금(金)', 쉬운 모드는 '쇠의 기운' */
  readonly detail: string;
  readonly element: FiveElement;
}

/** 이미지의 기둥 한 열. 시각을 모르면 시주 칸은 null */
export interface ShareColumn {
  readonly label: string;
  readonly stem: ShareGlyph | null;
  readonly branch: ShareGlyph | null;
  /** 일주(나를 나타내는 기둥)면 true */
  readonly isDay: boolean;
}

/** 오행 막대 하나 */
export interface ShareElement {
  readonly element: FiveElement;
  readonly label: string;
  readonly count: number;
}

/** 결과 이미지 내용 */
export interface ShareCard {
  readonly serviceName: string;
  readonly tagline: string;
  readonly title: string;
  /** 생년월일시·성별·출생지 한 줄. 넣기로 고르지 않으면 null */
  readonly birthLine: string | null;
  /** 나는·일할 때는·재물은·지금은 */
  readonly lines: readonly ShareLine[];
  readonly columns: readonly ShareColumn[];
  readonly elements: readonly ShareElement[];
  readonly elementCaption: string;
  readonly summary: readonly string[];
  readonly notes: readonly string[];
  /** 계산 기준. 쉬운 모드는 적지 않는다 (T20.2) */
  readonly settings: string | null;
  readonly disclaimer: string;
  readonly address: string;
}

/** 이미지 내용 선택 */
export interface ShareCardOptions {
  /** 생년월일시·출생지를 넣을지 (기본 false) */
  readonly includeBirth: boolean;
  /** 풀이 네 줄 (share-lines.ts) */
  readonly lines: readonly ShareLine[];
  /** 화면의 모드. 쉬운 모드는 이미지도 역학의 말 없이 적는다 (T20.2) */
  readonly mode: ViewMode;
}

/** 원국표 글자 → 이미지 글자. 쉬운 모드는 한자를 그림으로 두고 빗댄 말과 기운을 적는다 */
export function shareGlyphOf(glyph: ChartGlyph, mode: ViewMode): ShareGlyph {
  if (mode === 'easy') {
    const detail = `${plainElementName(glyph.element)}의 기운`;
    const korean = glyphWord(glyph.char);
    return { char: webfontText(glyph.char), korean, detail, element: glyph.element };
  }
  const detail = `${YIN_YANG_LABELS[glyph.yinYang]} · ${elementLabel(glyph.element)}`;
  return { char: webfontText(glyph.char), korean: glyph.korean, detail, element: glyph.element };
}

/** 원국표의 한 칸. 시각을 몰라 비었으면 null */
function glyphOf(glyph: ChartGlyph | null, mode: ViewMode): ShareGlyph | null {
  return glyph === null ? null : shareGlyphOf(glyph, mode);
}

/** 오행 줄: '금(金)이 3글자로 가장 많고, 목(木)은 없어요' */
function elementSummary(elements: readonly ShareElement[]): string {
  const max = Math.max(...elements.map((item) => item.count));
  const most = elements.filter((item) => item.count === max).map((item) => item.label);
  const missing = elements.filter((item) => item.count === 0).map((item) => item.label);
  const mostText = `${withSubject(most.join('·'))}${most.length > 1 ? ' 각' : ''} ${String(max)}글자로 가장 많고`;
  const missingText =
    missing.length === 0 ? '다섯 오행이 모두 있어요' : `${withTopic(missing.join('·'))} 없어요`;
  return `오행: ${mostText}, ${missingText}`;
}

/** 한 줄 요약: 일간, 강약(용신 판단 보류면 밝힘), 오행 많고 없음 */
function summaryOf(
  result: CalculationResult,
  analysis: ChartAnalysis,
  columns: readonly ShareColumn[],
  elements: readonly ShareElement[],
): string[] {
  const day = columns.find((column) => column.isDay)?.stem;
  const { strength, yongsin } = yongsinReportOf(result, analysis).judgment;
  const held = yongsin.eokbu.status === 'held' ? ' (특수 구조라 용신 판단은 보류)' : '';
  return [
    ...(day === undefined || day === null
      ? []
      : [`일간(나를 나타내는 글자): ${day.char}(${day.korean}) · ${day.detail}`]),
    `강약: ${STRENGTH_LEVEL_LABELS[strength.level]}${held}`,
    elementSummary(elements),
  ];
}

/** 쉬운 모드의 요약: 나를 나타내는 글자, 내 힘, 다섯 기운의 많고 적음 (T20.2) */
function easySummaryOf(result: CalculationResult, analysis: ChartAnalysis): string[] {
  const { stem } = result.pillars.day;
  const { rows } = plainYongsinOf(yongsinReportOf(result, analysis), {
    southern: false,
    easy: true,
  });
  const valueOf = (id: PlainRow['id']) => rows.find((row) => row.id === id)?.value ?? '';
  return [
    `나를 나타내는 글자: ${glyphWord(stem)}`,
    `내 힘: ${valueOf('strength')} · 도움이 되는 기운: ${valueOf('good')}`,
    elementBalanceText(result.pillars),
  ];
}

/** 이미지 아래 안내의 글: 시각 모름, 경계 출생 */
const NOTE_TEXTS: Readonly<
  Record<ViewMode, { readonly hour: string; readonly candidates: string }>
> = {
  easy: {
    hour: '태어난 시각을 몰라 시의 칸은 비워 두었어요.',
    candidates: '글자가 바뀌는 때 가까이에 태어나 다른 사주가 있을 수 있어요.',
  },
  expert: {
    hour: '출생 시각을 몰라 시주는 비워 두었어요.',
    candidates:
      '절입·시진 경계에 가까워 다른 사주가 있을 수 있어요. 결과 화면에서 함께 볼 수 있어요.',
  },
};

/** 이미지 아래 안내 */
function notesOf(result: CalculationResult, mode: ViewMode): string[] {
  const { hour, candidates } = NOTE_TEXTS[mode];
  return [
    ...(result.hourKnown ? [] : [hour]),
    ...(result.candidates.length > 0 ? [candidates] : []),
  ];
}

/** 원국표의 네 기둥. 쉬운 모드는 읽는 차례(해·달·날·시)로 놓는다 */
function columnsOf(result: CalculationResult, mode: ViewMode): ShareColumn[] {
  const easy = mode === 'easy';
  const columns = chartColumns(result.pillars).map((column) => ({
    label: easy ? EASY_PILLAR_LABELS[column.position] : column.label,
    stem: glyphOf(column.stem, mode),
    branch: glyphOf(column.branch, mode),
    isDay: column.position === 'day',
  }));
  return easy ? columns.reverse() : columns;
}

/** 다섯 기운의 막대와 제목 */
function elementsOf(result: CalculationResult, mode: ViewMode) {
  const counts = elementCounts(result.pillars);
  const total = counts.reduce((sum, item) => sum + item.count, 0);
  if (mode === 'expert') {
    const elementCaption = `오행 분포 (천간·지지 ${String(total)}글자, 지장간 제외)`;
    return { elements: counts, elementCaption };
  }
  const elements = counts.map((item) => ({ ...item, label: plainElementName(item.element) }));
  return { elements, elementCaption: '내 안의 다섯 기운' };
}

/** 계산 결과로 이미지 내용을 만든다 */
export function shareCardOf(
  input: BirthInput,
  result: CalculationResult,
  analysis: ChartAnalysis,
  options: ShareCardOptions,
): ShareCard {
  const { mode } = options;
  const easy = mode === 'easy';
  const columns = columnsOf(result, mode);
  const { elements, elementCaption } = elementsOf(result, mode);
  const applied = appliedSettings(result.options);
  return {
    serviceName: SERVICE_NAME,
    tagline: SERVICE_TAGLINE,
    title: RESULT_TITLE,
    birthLine: options.includeBirth ? describeInput(input) : null,
    lines: options.lines,
    columns,
    elements,
    elementCaption,
    summary: easy
      ? easySummaryOf(result, analysis)
      : summaryOf(result, analysis, columns, elements),
    notes: notesOf(result, mode),
    settings: easy ? null : `계산 기준: ${applied.profileTitle} · ${applied.timeRules}`,
    disclaimer: DISCLAIMER_TEXT,
    address: SERVICE_ADDRESS,
  };
}
