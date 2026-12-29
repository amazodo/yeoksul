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
import { describeInput } from '@/features/saju/input-summary';
import { YIN_YANG_LABELS, elementLabel } from '@/features/saju/labels';
import { withSubject, withTopic } from '@/features/saju/particles';
import { STRENGTH_LEVEL_LABELS } from '@/features/saju/yongsin-labels';
import { yongsinReportOf } from '@/features/saju/yongsin-view';
import { webfontText } from '@/lib/hanja-forms';
import { DISCLAIMER_TEXT, SERVICE_ADDRESS, SERVICE_NAME, SERVICE_TAGLINE } from '@/lib/site';

import type { ShareLine } from './share-lines';

/** 이미지의 글자 한 칸 */
export interface ShareGlyph {
  /** 한자 (웹폰트 자형) */
  readonly char: string;
  readonly korean: string;
  /** '양 · 금(金)' */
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
  readonly settings: string;
  readonly disclaimer: string;
  readonly address: string;
}

/** 이미지 내용 선택 */
export interface ShareCardOptions {
  /** 생년월일시·출생지를 넣을지 (기본 false) */
  readonly includeBirth: boolean;
  /** 풀이 네 줄 (share-lines.ts) */
  readonly lines: readonly ShareLine[];
}

/** 원국표 글자 → 이미지 글자 */
export function shareGlyphOf(glyph: ChartGlyph): ShareGlyph {
  const detail = `${YIN_YANG_LABELS[glyph.yinYang]} · ${elementLabel(glyph.element)}`;
  return { char: webfontText(glyph.char), korean: glyph.korean, detail, element: glyph.element };
}

/** 원국표의 한 칸. 시각을 몰라 비었으면 null */
function glyphOf(glyph: ChartGlyph | null): ShareGlyph | null {
  return glyph === null ? null : shareGlyphOf(glyph);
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

/** 이미지 아래 안내: 시각 모름, 경계 출생 */
function notesOf(result: CalculationResult): string[] {
  return [
    ...(result.hourKnown ? [] : ['출생 시각을 몰라 시주는 비워 두었어요.']),
    ...(result.candidates.length > 0
      ? ['절입·시진 경계에 가까워 다른 사주가 있을 수 있어요. 결과 화면에서 함께 볼 수 있어요.']
      : []),
  ];
}

/** 원국표의 네 기둥 */
function columnsOf(result: CalculationResult): ShareColumn[] {
  return chartColumns(result.pillars).map((column) => ({
    label: column.label,
    stem: glyphOf(column.stem),
    branch: glyphOf(column.branch),
    isDay: column.position === 'day',
  }));
}

/** 계산 결과로 이미지 내용을 만든다 */
export function shareCardOf(
  input: BirthInput,
  result: CalculationResult,
  analysis: ChartAnalysis,
  options: ShareCardOptions,
): ShareCard {
  const columns = columnsOf(result);
  const elements = elementCounts(result.pillars);
  const total = elements.reduce((sum, item) => sum + item.count, 0);
  const applied = appliedSettings(result.options);
  return {
    serviceName: SERVICE_NAME,
    tagline: SERVICE_TAGLINE,
    title: RESULT_TITLE,
    birthLine: options.includeBirth ? describeInput(input) : null,
    lines: options.lines,
    columns,
    elements,
    elementCaption: `오행 분포 (천간·지지 ${String(total)}글자, 지장간 제외)`,
    summary: summaryOf(result, analysis, columns, elements),
    notes: notesOf(result),
    settings: `계산 기준: ${applied.profileTitle} · ${applied.timeRules}`,
    disclaimer: DISCLAIMER_TEXT,
    address: SERVICE_ADDRESS,
  };
}
