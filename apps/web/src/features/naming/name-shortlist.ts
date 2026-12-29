/**
 * 담아 둔 이름 (T18.8, FR-NM-16): 담은 이름을 지금의 사주와 부모님에 맞춰 견주고, 보낼 글로 쓴다.
 * 저장하는 것은 성과 이름, 고른 한자뿐이다. 점수와 사주는 저장하지 않고 볼 때마다 다시 셈한다.
 */
import type { FortuneScore, NamePeople } from '@yeoksul/engine';
import type { SoundElementVariant } from '@yeoksul/knowledge';
import { z } from 'zod';

import { GRADE_LABELS } from '@/features/fortune/fortune-view';
import { SERVICE_ADDRESS, SERVICE_NAME } from '@/lib/site';

import { chosenHanjaOf, type HanjaChoice } from './name-letters';
import type { NamePoints } from './name-points';
import { nameReportOf } from './name-report';
import { nameFormSchema, type NameEntry } from './schema';

/** 담을 수 있는 이름의 수 */
export const SHORTLIST_LIMIT = 20;

/** 이름 화면의 주소. 받은 사람이 직접 볼 수 있게 글 끝에 붙인다 */
const NAMING_ADDRESS = `https://${SERVICE_ADDRESS}/naming`;

/** 담아 둔 이름 하나 */
export interface KeptName {
  readonly entry: NameEntry;
  readonly choice: HanjaChoice;
}

/** 저장소에서 읽은 이름의 검사. 입력 칸과 같은 규칙이고, 이름은 비어 있으면 안 된다 */
const keptNameSchema = z
  .object({
    entry: nameFormSchema.pick({ surname: true, givenName: true }),
    choice: z.array(z.string()),
  })
  .refine(
    ({ entry, choice }) =>
      entry.givenName !== '' && choice.length === `${entry.surname}${entry.givenName}`.length,
  );

/** 저장소에서 읽은 값 → 담아 둔 이름들. 맞지 않는 것은 버린다 */
export function sanitizeShortlist(value: unknown): KeptName[] {
  if (!Array.isArray(value)) return [];
  return value
    .flatMap((item) => {
      const parsed = keptNameSchema.safeParse(item);
      return parsed.success ? [parsed.data] : [];
    })
    .slice(0, SHORTLIST_LIMIT);
}

/** 같은 이름인지 견주는 값: 한자까지 같아야 같은 이름이다 */
export function keptNameKey({ entry, choice }: KeptName): string {
  return `${entry.surname}${entry.givenName} ${choice.map((hanja) => hanja || '-').join('')}`;
}

/** 담아 둔 이름 한 줄 */
export interface KeptNameView {
  readonly key: string;
  readonly kept: KeptName;
  /** '김건우 (金健宇)' */
  readonly title: string;
  /** '굳셀 건 · 집 우'. 한자를 고르지 않았으면 null */
  readonly meaning: string | null;
  readonly points: NamePoints;
  readonly result: FortuneScore;
}

/** 이름 글자의 뜻 */
function meaningOf({ entry, choice }: KeptName): string | null {
  const given = (chosenHanjaOf(entry, choice) ?? []).slice(entry.surname.length);
  const words = given.flatMap(({ meaning }) => (meaning === null ? [] : [meaning]));
  return words.length === 0 ? null : words.join(' · ');
}

/** 담아 둔 이름들을 지금 넣은 사주와 부모님에 맞춰 점수가 높은 차례로 */
export function shortlistOf(
  names: readonly KeptName[],
  people: NamePeople,
  method: SoundElementVariant,
): KeptNameView[] {
  return names
    .flatMap((kept) => {
      const report = nameReportOf(kept.entry, kept.choice, people, method);
      if (report === null) return [];
      const { title, points, evaluation } = report;
      const view = { title, points, result: evaluation.result, meaning: meaningOf(kept) };
      return [{ key: keptNameKey(kept), kept, ...view }];
    })
    .sort((a, b) => b.result.score - a.result.score);
}

/** 문장들을 한 줄로 */
function joined(points: NamePoints['goods']): string {
  return points.map(({ text }) => text).join(' ');
}

/** 보낼 글의 이름 하나 */
function linesOf({ title, meaning, points, result }: KeptNameView, index: number): string[] {
  const score = `${String(result.score)}점 ${GRADE_LABELS[result.grade]}`;
  return [
    `${String(index + 1)}. ${title} ${score}`,
    ...(meaning === null ? [] : [`   뜻: ${meaning}`]),
    ...(points.goods.length === 0 ? [] : [`   좋은 점: ${joined(points.goods)}`]),
    ...(points.lacks.length === 0 ? [] : [`   아쉬운 점: ${joined(points.lacks)}`]),
    '',
  ];
}

/** 담아 둔 이름을 보낼 글. 이름과 점수, 풀이만 있고 생년월일시는 없다 (NFR-PRIV-01) */
export function shortlistTextOf(views: readonly KeptNameView[]): string {
  return [
    `이름 후보 ${String(views.length)}개 — ${SERVICE_NAME}`,
    '',
    ...views.flatMap(linesOf),
    '점수는 이 서비스가 정한 기준이에요. 재미와 참고로 봐 주세요.',
    NAMING_ADDRESS,
  ].join('\n');
}
