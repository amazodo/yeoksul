/**
 * 궁합 이미지에 들어갈 내용 (T10.6, FR-GH-10): 사이를 부르는 한 줄(T18.7), 두 사람의 일주, 필요한 기운, 화면과 같은 풀이.
 * - 생년월일시·성별·출생지는 사람마다 따로 고를 때만 넣는다 (NFR-PRIV-01).
 * - 여덟 글자 전체는 넣지 않는다. 연·월·일주를 알면 60년 안에서 태어난 날이 하나로 정해져
 *   상대의 생일을 넣은 것과 같다.
 * - 배우자 자리 풀이는 한 사람의 사주만 읽은 글이라 넣지 않는다.
 * - 점수·개수는 화면처럼 내지 않는다 (FR-GH-06).
 */
import type { BirthInput, CalculationResult, GunghapSection } from '@yeoksul/engine';

import { GUNGHAP_TITLE } from '@/features/navigation/paths';
import { appliedSettings } from '@/features/saju/applied-settings';
import { chartColumns } from '@/features/saju/chart';
import { describeInput } from '@/features/saju/input-summary';
import { shareGlyphOf, type ShareGlyph } from '@/features/share/share-card';
import { DISCLAIMER_TEXT, SERVICE_ADDRESS, SERVICE_NAME, SERVICE_TAGLINE } from '@/lib/site';

import {
  comparisonOf,
  elementNotesOf,
  GUNGHAP_CAUTION,
  GUNGHAP_PARTIES,
  gunghapLineOf,
  gunghapReadingOf,
  hourUnknownNote,
  neededElementsOf,
  PARTY_NAMES,
  pillarChangeNote,
  pointTextOf,
  type GunghapLine,
  type GunghapParty,
  type GunghapResults,
} from './gunghap-view';

/** 두 사람의 입력 */
export type GunghapInputs = Readonly<Record<GunghapParty, BirthInput>>;

/** 생년월일시·성별·출생지를 넣을 사람 (기본은 아무도 넣지 않는다) */
export type GunghapBirthChoice = Readonly<Record<GunghapParty, boolean>>;
export const NO_BIRTH: GunghapBirthChoice = { mine: false, partner: false };

/** 한 사람의 칸: 일주 두 글자와 필요한 기운 */
export interface GunghapCardParty {
  readonly name: string;
  /** 일간 (그 사람을 나타내는 글자) */
  readonly stem: ShareGlyph;
  /** 일지 (배우자 자리) */
  readonly branch: ShareGlyph;
  readonly needed: string;
}

/** 풀이 한 점. 오행 이름과 해 볼 방법은 없을 수 있다 */
export interface GunghapCardPoint {
  readonly elements: string | null;
  readonly reading: string;
  readonly remedy: string | null;
}

/** 풀이 한 묶음 (잘 맞는 점·맞춰 갈 점·참고할 점) */
export interface GunghapCardSection {
  readonly title: string;
  readonly points: readonly GunghapCardPoint[];
}

/** 궁합 이미지 내용 */
export interface GunghapCard {
  readonly serviceName: string;
  readonly tagline: string;
  readonly title: string;
  /** 생년월일시 줄. 넣기로 고른 사람 것만 있다 */
  readonly birthLines: readonly string[];
  /** 두 사람 사이를 부르는 한 줄과 함께 해 볼 일 */
  readonly line: GunghapLine;
  readonly parties: readonly GunghapCardParty[];
  readonly sections: readonly GunghapCardSection[];
  readonly notes: readonly string[];
  readonly settings: string;
  readonly disclaimer: string;
  readonly address: string;
}

/** 일간과 일지가 무엇인지 (화면의 원국표 아래 안내와 같은 뜻) */
const DAY_PILLAR_NOTE = '일간은 그 사람을 나타내는 글자, 일지는 배우자 자리예요.';
/** 경계 근처 출생이거나 시각을 모를 때. 어느 기둥인지는 적지 않는다 (태어난 때를 짐작하게 한다) */
const CHANGE_NOTE = '태어난 때에 따라 일부 글자가 달라질 수 있고, 그러면 풀이도 달라져요.';
/** 필요한 기운을 견주지 않은 사람 */
const NOT_COMPARED = '견주지 않음';

/** 일주의 두 글자 */
function dayGlyphs(result: CalculationResult): Pick<GunghapCardParty, 'stem' | 'branch'> {
  const day = chartColumns(result.pillars).find((column) => column.position === 'day');
  if (day?.stem == null || day.branch === null) throw new Error('일주가 없는 사주입니다');
  return { stem: shareGlyphOf(day.stem), branch: shareGlyphOf(day.branch) };
}

/** 두 사람의 칸 */
function partiesOf(results: GunghapResults): GunghapCardParty[] {
  return neededElementsOf(results).map(({ party, element }) => ({
    name: PARTY_NAMES[party],
    ...dayGlyphs(results[party]),
    needed: `필요한 기운: ${element ?? NOT_COMPARED}`,
  }));
}

/** 화면의 풀이 묶음 → 이미지의 묶음 */
function sectionOf({ title, points }: GunghapSection): GunghapCardSection {
  return {
    title,
    points: points.map((point) => {
      const elements = elementNotesOf(point.elements).join(' · ');
      const remedy = pointTextOf(point, 'remedy');
      return {
        elements: elements === '' ? null : elements,
        reading: pointTextOf(point, 'reading'),
        remedy: remedy === '' ? null : remedy,
      };
    }),
  };
}

/** 이미지 아래 안내: 재미와 참고, 일간·일지의 뜻, 시각 모름, 달라질 수 있는 글자 */
function notesOf(results: GunghapResults): string[] {
  const hourNote = hourUnknownNote(results);
  const changes = GUNGHAP_PARTIES.some((party) => pillarChangeNote(results[party], party) !== null);
  return [
    GUNGHAP_CAUTION,
    DAY_PILLAR_NOTE,
    ...(hourNote === null ? [] : [hourNote]),
    ...(changes ? [CHANGE_NOTE] : []),
  ];
}

/** 두 계산 결과로 이미지 내용을 만든다. 풀이는 화면 모드와 상관없이 쉬운 모드의 글이다 */
export function gunghapCardOf(
  inputs: GunghapInputs,
  results: GunghapResults,
  birth: GunghapBirthChoice,
): GunghapCard {
  const applied = appliedSettings(results.mine.options);
  const comparison = comparisonOf(results);
  return {
    serviceName: SERVICE_NAME,
    tagline: SERVICE_TAGLINE,
    title: GUNGHAP_TITLE,
    birthLines: GUNGHAP_PARTIES.filter((party) => birth[party]).map(
      (party) => `${PARTY_NAMES[party]}: ${describeInput(inputs[party])}`,
    ),
    line: gunghapLineOf(comparison),
    parties: partiesOf(results),
    sections: gunghapReadingOf(comparison, 'easy').sections.map(sectionOf),
    notes: notesOf(results),
    settings: `계산 기준: ${applied.profileTitle} · ${applied.timeRules}`,
    disclaimer: DISCLAIMER_TEXT,
    address: SERVICE_ADDRESS,
  };
}
