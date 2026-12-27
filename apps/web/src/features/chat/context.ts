/**
 * 상담 맥락 만들기 (T8.7, ADR-0005). 화면에 이미 보이는 쉬운 모드 글로 만든다.
 * - 엔진 결과 요약: 원국 간지, 원국 구조, 강약·용신, 고른 해의 세운과 그해 대운
 * - 주제 풀이: 쉬운 모드 조립 문장과 카드 ID (AI 다듬기 요청과 같다)
 * 입력값(생년월일시·출생지·성별)은 계산에만 쓰고 싣지 않는다. 대운 시작 나이·교운 날짜도 싣지 않는다 (NFR-PRIV-03)
 */
import {
  seunOf,
  type BirthInput,
  type CalculationResult,
  type ChartAnalysis,
  type FourPillars,
  type PillarPosition,
  type UtcInstant,
} from '@yeoksul/engine';

import { refineRequestOf } from '../refine/contract';
import { interpretationOf, yearLuckRequestsOf } from '../saju/interpretation-view';
import { PILLAR_LABELS } from '../saju/labels';
import { ganjiText } from '../saju/luck-labels';
import { structureLines } from '../saju/summary';
import { easySummary, yongsinReportOf, type YongsinReport } from '../saju/yongsin-view';
import { ENGINE_FACT_IDS, type ChatContext, type ChatFact } from './contract';

/** 원국 줄의 기둥 차례 (연 → 시, 원국표와 반대로 읽는 차례) */
const PILLAR_ORDER: readonly PillarPosition[] = ['year', 'month', 'day', 'hour'];

/** 맥락을 만들 재료 (결과 화면이 가진 값) */
export interface ChatContextSource {
  readonly input: BirthInput;
  readonly result: CalculationResult;
  readonly analysis: ChartAnalysis;
  readonly now: UtcInstant;
  /** 운의 흐름에서 고른 해 (없으면 지금 해) */
  readonly year?: number;
  /** 관계 풀이의 배우자 별 (계산 설정, T8.4) */
  readonly spouseStar?: boolean;
}

/** 원국 줄: 네 기둥 간지 (시각을 모르면 시주는 비운다) */
function pillarsFact(pillars: FourPillars): ChatFact {
  const parts = PILLAR_ORDER.map((position) => {
    const ganji = pillars[position];
    const label = PILLAR_LABELS[position];
    return ganji === null
      ? `${label}는 태어난 시각을 몰라 비워 둡니다`
      : `${label} ${ganjiText(ganji)}`;
  });
  return { id: ENGINE_FACT_IDS.pillars, text: `원국(사주 여덟 글자): ${parts.join(', ')}.` };
}

/** 강약·용신 줄. 두 용신의 관계 설명은 규칙 카드라 그 카드 ID로 따로 둔다 */
function yongsinFacts(report: YongsinReport): ChatFact[] {
  const lines = easySummary(report);
  const card = report.relationCard;
  if (card === undefined) return [{ id: ENGINE_FACT_IDS.yongsin, text: lines.join(' ') }];
  return [
    { id: ENGINE_FACT_IDS.yongsin, text: lines.slice(0, -1).join(' ') },
    { id: card.id, text: lines.at(-1) ?? '' },
  ];
}

/** 운 줄: 고른 해의 세운과 그해 대운 (달력 연도와 간지만) */
function luckFact(input: BirthInput, now: UtcInstant, year?: number): ChatFact | null {
  const [request] = yearLuckRequestsOf(input, now, year);
  if (request === undefined) return null;
  const seun = `${String(request.year)}년 세운은 ${ganjiText(seunOf(request.year).ganji)}입니다.`;
  const daeun = request.daeun === null ? '' : ` 그해 대운은 ${ganjiText(request.daeun)}입니다.`;
  const handover = request.handover ? ' 그해 안에 대운이 바뀝니다.' : '';
  return { id: ENGINE_FACT_IDS.luck, text: `${seun}${daeun}${handover}` };
}

/** 결과 화면 값으로 상담 맥락을 만든다 */
export function chatContextOf(source: ChatContextSource): ChatContext {
  const { input, result, analysis, now, year, spouseStar } = source;
  const luck = luckFact(input, now, year);
  const facts: ChatFact[] = [
    pillarsFact(result.pillars),
    { id: ENGINE_FACT_IDS.structure, text: structureLines(result.pillars, analysis).join(' ') },
    ...yongsinFacts(yongsinReportOf(result, analysis)),
    ...(luck === null ? [] : [luck]),
  ];
  const topics = interpretationOf(input, result, now, 'easy', year, spouseStar);
  return { facts, topics: refineRequestOf(topics)?.topics ?? [] };
}
