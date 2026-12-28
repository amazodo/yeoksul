/**
 * 사주와 부모님을 이름과 묶은 풀이 (T11.9·T11.10, FR-NM-13·14): 타고난 사주, 사주와 이름, 부모님과 이름, 담으면 좋은 기운.
 * 넣은 사람의 몫만 나온다. 셈법과 근거는 참고 칸에 적는다.
 */
import {
  abundantOf,
  comparableYongsinOf,
  missingOf,
  nameFamilyOf,
  nameVowelToneOf,
  type NameEvaluation,
  type NameFamily,
  type NameOwner,
  type NamePeople,
  type ParentFit,
  type ParentNameFit,
  type ParentRole,
  type SoundRelation,
} from '@yeoksul/engine';
import {
  FIVE_ELEMENTS,
  type FiveElement,
  type NameBond,
  type NameBondTarget,
  type NeededElementGrade,
} from '@yeoksul/knowledge';
import { getNamingRows } from '@yeoksul/knowledge/naming';

import { webfontText } from '@/lib/hanja-forms';

import { PERSON_LABELS } from './people';

const ELEMENT_ROWS = new Map(getNamingRows('name-elements').map((row) => [row.element, row]));
const NATURES = new Map(getNamingRows('name-natures').map((row) => [row.element, row]));
const ECHOES = new Map(
  getNamingRows('name-echoes').map((row) => [`${row.mood} ${row.tone}`, row.text]),
);
const BONDS = new Map(
  getNamingRows('name-bonds').map((row) => [`${row.target} ${row.bond}`, row.text]),
);

/** 화면에 내는 고정 문장. 금지 표현 시험이 모두 읽는다 */
export const PEOPLE_SENTENCES = {
  noNeed: '어느 한 기운을 꼭 채워야 하는 사주가 아니에요. 소리와 뜻이 마음에 드는지를 먼저 보세요.',
  fills: '이름에 바로 그 기운이 들어 있어요. 부를 때마다 채워 주는, 잘 맞는 짝이에요.',
  supports: '이름에 그 기운을 길러 주는 소리가 있어요. 뒤에서 든든히 받쳐 주는 이름이에요.',
  assists: '똑같은 기운은 아니지만, 같은 편에서 거드는 소리가 들어 있어요.',
  none: '이름에는 그 기운이 뚜렷하지 않아요. 나쁜 이름이라는 뜻은 아니에요. 새로 짓는 중이라면 한자나 첫소리로 채워 볼 수 있어요.',
  fromHanja: '소리에는 약하지만 한자가 그 기운을 채워 줘요.',
  evenBalance: '이미 넉넉한 기운을 더 얹지 않아서 사주의 균형을 흔들지 않는 이름이에요.',
  hourUnknown: '태어난 시각을 몰라 여섯 글자로만 세었어요.',
  sameName:
    '이름이 똑같아요. 부모와 같은 이름은 출생신고가 받아들여지지 않으니, 새로 짓는 중이라면 다른 이름을 골라 주세요.',
  scarceFilled: '이 이름이 그 기운을 담아 식구의 빈자리를 채워 줘요.',
} as const;

const NAME_RELATIONS: Readonly<Record<SoundRelation, string>> = {
  generating: '두 이름의 첫소리가 서로 도와서, 나란히 불러도 부드럽게 이어져요.',
  same: '두 이름의 첫소리가 같은 결이라, 나란히 부르면 한 식구처럼 들려요.',
  controlling: '두 이름의 첫소리가 서로 다른 결이라, 나란히 불러도 또렷이 구분돼요.',
};
/** 여덟 글자를 다 아는 사주의 글자 수 */
const FULL_LETTER_COUNT = 8;
/** 없는 기운은 둘까지만 말한다 */
const MISSING_LIMIT = 2;

/** 오행의 우리말 이름 ('나무') */
export function plainElementOf(element: FiveElement): string {
  return ELEMENT_ROWS.get(element)?.plain ?? '';
}

/** 오행 하나와 글자 수 */
export interface ElementChip {
  readonly element: FiveElement;
  readonly label: string;
  readonly count: number;
}

/** 이름표가 붙은 문장 */
export interface LabeledText {
  readonly label: string;
  readonly text: string;
}

/** 타고난 사주 */
export interface SajuView {
  readonly chips: readonly ElementChip[];
  readonly text: string;
  /** 시각을 몰라 여섯 글자로 셌다는 알림 */
  readonly note: string | null;
}

/** 부모 한 사람의 풀이 */
export interface ParentView {
  readonly role: ParentRole;
  /** '아버지 — 물의 기운' */
  readonly title: string;
  readonly text: string;
}

/** 부모님과 이름 */
export interface FamilyView {
  readonly parents: readonly ParentView[];
  readonly scarce: string | null;
}

/** 사람들과 이름의 풀이. 넣지 않은 몫은 null이거나 비어 있다 */
export interface PeopleReport {
  readonly saju: SajuView | null;
  readonly match: readonly LabeledText[];
  readonly family: FamilyView | null;
  /** 이름을 아직 넣지 않았을 때 담으면 좋은 기운 */
  readonly direction: string | null;
}

/** 그 기운의 글자 예 ('림(林), 수(樹)') */
function lettersOf(element: FiveElement): string {
  const letters = ELEMENT_ROWS.get(element)?.letters ?? [];
  return webfontText(letters.map(([reading, hanja]) => `${reading}(${hanja})`).join(', '));
}

/** 타고난 사주: 성향, 많은 기운, 없는 기운 */
function sajuViewOf(owner: NameOwner): SajuView {
  const chips = FIVE_ELEMENTS.map((element) => ({
    element,
    label: plainElementOf(element),
    count: owner.counts[element],
  }));
  const texts = [
    NATURES.get(owner.dayElement)?.nature,
    ...abundantOf(owner).map((element) => NATURES.get(element)?.many),
    ...missingOf(owner)
      .slice(0, MISSING_LIMIT)
      .map((element) => NATURES.get(element)?.missing),
  ];
  const total = chips.reduce((sum, { count }) => sum + count, 0);
  return {
    chips,
    text: texts.filter((text) => text !== undefined).join(' '),
    note: total < FULL_LETTER_COUNT ? PEOPLE_SENTENCES.hourUnknown : null,
  };
}

/** 필요한 기운과 그 힘 */
function neededLead(needed: FiveElement): string {
  const { plain = '', text = '' } = ELEMENT_ROWS.get(needed) ?? {};
  return `이 사주에는 ${plain}의 기운이 더해지면 좋아요. ${text}`;
}

/** 이름이 필요한 기운을 채우는지 */
function needTextOf({ comparison, need, isNeedFromHanja }: NameEvaluation): string {
  const { needed } = comparison;
  if (needed === null || need === null) return PEOPLE_SENTENCES.noNeed;
  const answer: NeededElementGrade | 'fromHanja' =
    isNeedFromHanja && need === 'fills' ? 'fromHanja' : need;
  return `${neededLead(needed)} ${PEOPLE_SENTENCES[answer]}`;
}

/** 이름이 더하는 기운이 사주에 고른지 */
function balanceTextOf({ balance }: NameEvaluation): string {
  const wordsOf = (elements: readonly FiveElement[]) => elements.map(plainElementOf).join('·');
  const { loads = [], gains = [] } = balance ?? {};
  const texts = [
    ...(gains.length === 0
      ? []
      : [`사주에 보이지 않던 ${wordsOf(gains)}의 기운을 이름이 보태 줘요.`]),
    ...(loads.length === 0
      ? []
      : [
          `이미 넉넉한 ${wordsOf(loads)}의 기운을 이름이 한 번 더 얹어서 그 빛깔이 진해져요. 부드럽게 하고 싶다면 한자를 바꿔 보세요.`,
        ]),
  ];
  return texts.length === 0 ? PEOPLE_SENTENCES.evenBalance : texts.join(' ');
}

/** 사주와 이름: 필요한 기운, 균형, 성향과 울림 */
function matchOf(owner: NameOwner, evaluation: NameEvaluation, givenName: string): LabeledText[] {
  const mood = NATURES.get(owner.dayElement)?.mood ?? '';
  return [
    { label: '필요한 기운', text: needTextOf(evaluation) },
    { label: '기운의 균형', text: balanceTextOf(evaluation) },
    { label: '성향과 울림', text: ECHOES.get(`${mood} ${nameVowelToneOf(givenName)}`) ?? '' },
  ];
}

/** 부모의 기운과 아이 또는 이름의 사이 */
function bondTextOf(target: NameBondTarget, bond: NameBond | null): string[] {
  const text = bond === null ? undefined : BONDS.get(`${target} ${bond}`);
  return text === undefined ? [] : [text];
}

/** 부모에게 넉넉한 기운이 아이를 돕는지 */
function supportTextOf(label: string, support: ParentFit['support']): string[] {
  if (support === null) return [];
  const help = support.grade === 'fills' ? '바로 채워 줘요' : '길러 줘요';
  return [
    `${label}에게 넉넉한 ${plainElementOf(support.element)}의 기운이 아이에게 필요한 기운을 ${help}.`,
  ];
}

/** 부모의 이름과 이 이름 */
function nameTextOf(label: string, fit: ParentNameFit | null): string[] {
  if (fit === null) return [];
  if (fit.isSame) return [`${label}와 ${PEOPLE_SENTENCES.sameName}`];
  if (fit.shared.length === 0) return [NAME_RELATIONS[fit.relation]];
  const letters = fit.shared.map((letter) => `'${letter}'`).join(', ');
  return [
    `${label} 이름의 ${letters} 글자가 함께 들어 있어요. 식구끼리 같은 글자를 피하는 집도 있으니 어른들과 이야기해 보세요.`,
  ];
}

/** 부모의 타고난 성향 */
function natureTextOf(label: string, element: FiveElement | null): string[] {
  const nature = element === null ? undefined : NATURES.get(element)?.nature;
  return nature === undefined ? [] : [`${label}는 ${nature}`];
}

/** 부모 한 사람. 할 말이 없으면 빈 배열 */
function parentViewOf({ role, element, toChild, toName, support, name }: ParentFit): ParentView[] {
  const label = PERSON_LABELS[role];
  const texts = [
    ...natureTextOf(label, element),
    ...bondTextOf('child', toChild),
    ...supportTextOf(label, support),
    ...bondTextOf('name', toName),
    ...nameTextOf(label, name),
  ];
  if (texts.length === 0) return [];
  const title = element === null ? label : `${label} — ${plainElementOf(element)}의 기운`;
  return [{ role, title, text: texts.join(' ') }];
}

/** 부모님의 사주를 모아 적은 기운. 이름이 비었으면 그 기운을 담자는 말은 direction이 한다 */
function scarceTextOf({ parents, scarce, filled }: NameFamily, hasName: boolean): string | null {
  if (scarce.length === 0) return null;
  const known = parents.filter(({ element }) => element !== null);
  const [only] = known;
  const who = known.length > 1 || only === undefined ? '두 분' : PERSON_LABELS[only.role];
  const lead = `${who}의 사주를 보면 ${scarce.map(plainElementOf).join('·')}의 기운이 가장 적어요.`;
  if (filled.length > 0) return `${lead} ${PEOPLE_SENTENCES.scarceFilled}`;
  const letters = scarce.slice(0, 1).map(lettersOf).join('');
  return hasName ? `${lead} 채우고 싶다면 ${letters} 같은 글자가 있어요.` : lead;
}

/** 이름을 짓기 전에 담으면 좋은 기운 */
function directionOf({ owner }: NamePeople, family: NameFamily | null): string | null {
  const needed = owner === null ? null : comparableYongsinOf(owner.eokbu);
  if (needed !== null) {
    return `${neededLead(needed)} ${lettersOf(needed)} 같은 글자에 그 기운이 들어 있어요.`;
  }
  const [first] = owner === null ? (family?.scarce ?? []) : missingOf(owner);
  if (first !== undefined) {
    return `${plainElementOf(first)}의 기운을 담으면 균형이 좋아져요. ${lettersOf(first)} 같은 글자에 그 기운이 들어 있어요.`;
  }
  return owner === null ? null : PEOPLE_SENTENCES.noNeed;
}

/** 사람들과 이름의 풀이. 이름을 비웠으면 evaluation은 null */
export function peopleReportOf(
  people: NamePeople,
  evaluation: NameEvaluation | null,
  givenName: string,
): PeopleReport {
  const { owner } = people;
  const family = evaluation?.family ?? nameFamilyOf(people, { sounds: [], hanja: [] });
  const parents = (family?.parents ?? []).flatMap(parentViewOf);
  const scarce = family === null ? null : scarceTextOf(family, evaluation !== null);
  return {
    saju: owner === null ? null : sajuViewOf(owner),
    match: owner === null || evaluation === null ? [] : matchOf(owner, evaluation, givenName),
    family: parents.length === 0 && scarce === null ? null : { parents, scarce },
    direction: evaluation === null ? directionOf(people, family) : null,
  };
}
