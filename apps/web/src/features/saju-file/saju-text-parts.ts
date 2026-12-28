/**
 * 내려받는 글의 묶음들 (T17.3): 화면의 풀이와, AI가 이어서 답할 때 쓸 계산 결과.
 * 생년월일시·성별·출생지·교운 날짜는 넣지 않는다 (NFR-PRIV-01)
 */
import {
  seunOf,
  wolunOf,
  type CalculationResult,
  type ChartAnalysis,
  type DaeunPillar,
  type Ganji,
  type PillarPosition,
} from '@yeoksul/engine';

import type { DisplayTopic } from '../refine/display';
import { elementCounts } from '../saju/chart';
import { branchDetailRows, stemDetailRows } from '../saju/chart-details';
import { glossaryEntry } from '../saju/glossary';
import { emptyTopicNote, topicHeadingOf, topicLabelOf } from '../saju/interpretation-view';
import { ganjiKorean, PILLAR_LABELS } from '../saju/labels';
import { daeunAgeLabel, ganjiText } from '../saju/luck-labels';
import { daeunReadingOf, easyLines, seunViewOf, type LuckContext } from '../saju/luck-view';
import type { MomentReading } from '../saju/moment-luck';
import {
  gongmangLines,
  letterUses,
  relationLines,
  sinsalUses,
  type TermUse,
} from '../saju/reading';
import { structureLines } from '../saju/summary';
import type { LuckTimeline } from '../saju/use-luck-timeline';
import { plainYongsinOf } from '../saju/yongsin-plain';
import { easySummary, yongsinReportOf } from '../saju/yongsin-view';

/** 앞으로 몇 해의 세운을 적을지 */
const SEUN_YEARS = 10;

/** 글의 한 묶음: 제목과 줄. 빈 줄은 문단을 나눈다 */
export interface TextSection {
  readonly title: string;
  readonly lines: readonly string[];
}

/** 내려받는 글의 재료 (결과 화면이 가진 값) */
export interface SajuTextSource {
  readonly result: CalculationResult;
  readonly analysis: ChartAnalysis;
  readonly timeline: LuckTimeline;
  readonly luck: LuckContext;
  readonly moments: readonly MomentReading[];
  readonly topics: readonly DisplayTopic[];
  /** 남반구 출생인지 (계절에 맞는 기운의 안내) */
  readonly southern: boolean;
}

/** 읽는 차례: 연주부터 시주까지 */
const PILLAR_ORDER: readonly PillarPosition[] = ['year', 'month', 'day', 'hour'];

/** '庚辰(경진)' */
function ganjiName(ganji: Ganji): string {
  return `${ganjiText(ganji)}(${ganjiKorean(ganji)})`;
}

/** 기둥 한 줄: 간지와 십신·지장간·12운성 */
function pillarLine({ result, analysis }: SajuTextSource, position: PillarPosition): string {
  const ganji = result.pillars[position];
  const label = PILLAR_LABELS[position];
  if (ganji === null) return `${label}: 태어난 시각을 몰라 비움`;
  const cellOf = (id: string) =>
    [...stemDetailRows(analysis), ...branchDetailRows(analysis)]
      .find((row) => row.id === id)
      ?.cells.get(position) ?? '';
  const details = [
    `천간 십신 ${cellOf('stem-ten-god')}`,
    `지지 십신 ${cellOf('branch-ten-god')}`,
    `지장간 ${cellOf('hidden-stems')}`,
    `12운성 ${cellOf('twelve-stage')}`,
  ];
  return `${label}: ${ganjiName(ganji)} / ${details.join(' / ')}`;
}

/** 여덟 글자와 오행, 글자 사이의 관계 */
export function chartSection(source: SajuTextSource): TextSection {
  const { result, analysis } = source;
  const counts = elementCounts(result.pillars).map((item) => `${item.label} ${String(item.count)}`);
  const relations = relationLines(analysis).map((line) => line.text);
  return {
    title: '여덟 글자',
    lines: [
      ...PILLAR_ORDER.map((position) => pillarLine(source, position)),
      `오행의 수: ${counts.join(', ')}`,
      ...structureLines(result.pillars, analysis),
      `글자 사이의 관계: ${relations.join(' / ') || '없음'}`,
      ...gongmangLines(analysis),
    ],
  };
}

/** 오늘의 운과 이번 달의 운 */
export function momentSections({ moments }: SajuTextSource): TextSection[] {
  return moments.map((item) => ({
    title: `${item.title} (${item.period}, ${ganjiText(item.ganji)} ${item.ganjiName})`,
    lines: [
      item.headline,
      ...item.paragraphs,
      ...item.areas.map((area) => `${area.label}: ${area.text}`),
      `해 볼 일: ${item.tip}`,
    ],
  }));
}

/** 주제 하나의 글 */
function topicText(topic: DisplayTopic, currentYear: number | null): string {
  if (topic.sentences.length > 0) return topic.sentences.map((item) => item.text).join(' ');
  return emptyTopicNote(topic.topic, topicLabelOf(topic, currentYear), topic.year);
}

/** 주제별 풀이 */
export function topicSections({ topics, timeline }: SajuTextSource): TextSection[] {
  return topics.map((topic) => ({
    title: topicHeadingOf(topic, timeline.currentYear),
    lines: [topicText(topic, timeline.currentYear)],
  }));
}

/** 강약과 용신: 쉬운 말과 용어로 쓴 요약 */
export function yongsinSection({ result, analysis, southern }: SajuTextSource): TextSection {
  const report = yongsinReportOf(result, analysis);
  const { rows, tip } = plainYongsinOf(report, southern);
  return {
    title: '강약과 용신',
    lines: [
      ...rows.map((row) => `${row.label}: ${row.value}. ${row.text}`),
      ...(tip === null ? [] : [`해 볼 일: ${tip}`]),
      `용어로 쓰면: ${easySummary(report).join(' ')}`,
    ],
  };
}

/** 대운 한 줄. 지금 흐르는 칸에 표시한다 */
function daeunLine(pillar: DaeunPillar, current: DaeunPillar | null): string {
  const mark = pillar.order === current?.order ? ' ← 지금' : '';
  return `${daeunAgeLabel(pillar)}: ${ganjiName(pillar.ganji)}${mark}`;
}

/** 대운표와 지금 대운의 풀이 */
export function daeunSection({ timeline, luck }: SajuTextSource): TextSection[] {
  const { view } = timeline;
  if (view === null) return [];
  const reading = view.current === null ? [] : easyLines(daeunReadingOf(luck, view.current).cards);
  return [
    {
      title: '대운 (10년마다 바뀌는 운)',
      lines: [
        ...view.calculation.primary.pillars.map((pillar) => daeunLine(pillar, view.current)),
        ...(reading.length === 0 ? [] : [`지금 대운: ${reading.join(' ')}`]),
      ],
    },
  ];
}

/** 올해부터 열 해의 세운과 고른 해의 풀이, 올해의 월운 */
export function seunSection({ timeline, luck }: SajuTextSource): TextSection[] {
  const { view, range, currentYear } = timeline;
  if (view === null || range === null || currentYear === null) return [];
  const years = Array.from({ length: SEUN_YEARS }, (_, index) => currentYear + index).filter(
    (year) => year <= range.last,
  );
  const seunLine = (year: number) => {
    const text = easyLines(seunViewOf(luck, view.calculation.primary, year).cards).join(' ');
    return `${String(year)}년 ${ganjiName(seunOf(year).ganji)}${text === '' ? '' : `: ${text}`}`;
  };
  const months = wolunOf(currentYear).map(
    (month) => `${month.start.term.korean}부터 ${ganjiName(month.ganji)}`,
  );
  return [
    { title: '세운 (해마다의 운, 입춘에 바뀜)', lines: years.map(seunLine) },
    { title: `${String(currentYear)}년의 월운 (절기에 바뀜)`, lines: [months.join(', ')] },
  ];
}

/** 용어 한 줄: 이름, 원국에서의 자리, 쉬운 뜻 */
function termLine({ glossaryId, where }: TermUse): string {
  const { term, easy } = glossaryEntry(glossaryId);
  return `${term} (${where.join(', ')}): ${easy}`;
}

/** 글자의 뜻과 신살 */
export function termSections({ analysis }: SajuTextSource): TextSection[] {
  const sinsal = sinsalUses(analysis).map(termLine);
  return [
    { title: '글자의 뜻', lines: letterUses(analysis).map(termLine) },
    ...(sinsal.length === 0 ? [] : [{ title: '신살 (곁들여 보는 옛 별 이름)', lines: sinsal }]),
  ];
}
