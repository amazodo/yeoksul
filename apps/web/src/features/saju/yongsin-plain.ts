/**
 * 강약과 용신을 쉬운 말로 (T17.1): 내 힘, 도움이 되는 기운, 조심할 기운, 태어난 계절에 맞는 기운.
 * 판단은 yongsin-view의 보고서를 그대로 쓰고 여기서는 말만 바꾼다. 기운을 생활에서 가까이하는 일은
 * 오행의 뜻을 옮겨 이 서비스가 썼다.
 */
import type { EokbuJudgment, EokbuYongsin } from '@yeoksul/engine';
import type { FiveElement, StrengthLevel, YongsinRole } from '@yeoksul/knowledge';

import { elementLabel } from './labels';
import { withTopic } from './particles';
import { roleElement, type YongsinReport } from './yongsin-view';

/** 한 줄: 이름, 값, 풀어 쓴 말 */
export interface PlainRow {
  readonly id: 'strength' | 'good' | 'care' | 'season';
  readonly label: string;
  readonly value: string;
  readonly text: string;
}

/** 쉬운 말로 쓴 강약과 용신 */
export interface PlainYongsin {
  readonly rows: readonly PlainRow[];
  /** 해 볼 일. 도움이 되는 기운을 정하지 못했으면 null */
  readonly tip: string | null;
}

/** 강약마다의 말 */
const STRENGTH_TEXTS: Readonly<Record<StrengthLevel, readonly [value: string, text: string]>> = {
  strong: [
    '강한 편',
    '나를 돕는 글자가 많아 스스로 밀고 나가는 힘이 넉넉해요. 그래서 힘을 더 보태기보다, 밖으로 쓰거나 다듬어 주는 기운이 올 때 균형이 잡혀요.',
  ],
  weak: [
    '약한 편',
    '내 힘을 밖으로 쓰게 하는 글자가 많아, 두루 살피는 대신 쉽게 지칠 수 있어요. 그래서 나를 돕고 채워 주는 기운이 올 때 편안해져요.',
  ],
  balanced: [
    '고른 편',
    '나를 돕는 글자와 힘을 쓰게 하는 글자가 비슷해서 어느 한쪽으로 크게 기울지 않아요.',
  ],
};

/** 한 기운이 크게 모인 특별한 짜임일 때 덧붙이는 말 */
const SPECIAL_TEXT =
  '한 기운이 유난히 크게 모인 특별한 짜임이라, 눌러서 맞추기보다 그 기운이 흘러갈 길을 터 주는 쪽으로 봐요.';

/** 오행마다의 뜻 */
const ELEMENT_MEANINGS: Readonly<Record<FiveElement, string>> = {
  wood: '새로 시작하고 자라나는 기운',
  fire: '밝히고 드러내는 기운',
  earth: '받쳐 주고 모으는 기운',
  metal: '가르고 매듭짓는 기운',
  water: '쉬고 스며드는 기운',
};

/** 오행을 생활에서 가까이하는 일 */
const ELEMENT_WAYS: Readonly<Record<FiveElement, string>> = {
  wood: '새로 배우는 일을 하나 시작하거나, 나무가 많은 길을 걸어 보세요.',
  fire: '생각을 사람들 앞에서 말해 보거나, 낮에 햇볕을 쬐며 걸어 보세요.',
  earth: '매일 같은 시간에 하는 일을 하나 정하거나, 흙길을 천천히 걸어 보세요.',
  metal: '미뤄 둔 일을 하나 매듭짓거나, 책상과 서랍을 깔끔하게 정리해 보세요.',
  water: '하루에 한 번 조용히 쉬며 책을 읽거나, 물가를 천천히 걸어 보세요.',
};

/** 오행 이름을 이어 적는다 (없는 것은 뺀다) */
function namesOf(elements: readonly (FiveElement | undefined)[]): string {
  return elements
    .filter((item) => item !== undefined)
    .map(elementLabel)
    .join(', ');
}

/** 역할 두 개의 오행 이름 */
function roleNames(eokbu: EokbuJudgment, roles: readonly YongsinRole[]): string {
  return namesOf(roles.map((role) => roleElement(eokbu, role)));
}

/** 도움이 되는 기운의 말: 가장 필요한 기운이 무엇이고 어떤 기운인지 */
function goodText(eokbu: EokbuJudgment, element: FiveElement): string {
  const tentative = 'provisional' in eokbu && eokbu.provisional;
  const lead = tentative ? '힘이 고른 편이라 차이는 크지 않지만, ' : '';
  return `${lead}가장 필요한 기운은 ${elementLabel(element)}, ${ELEMENT_MEANINGS[element]}이에요. 이 기운이 드는 해와 달에는 하려던 일에 힘이 붙기 쉬워요.`;
}

/** 도움이 되는 기운과 조심할 기운 (용신을 정했을 때) */
function decidedRows(eokbu: EokbuJudgment, element: FiveElement): PlainRow[] {
  const care = roleElement(eokbu, 'gisin');
  return [
    {
      id: 'good',
      label: '도움이 되는 기운',
      value: roleNames(eokbu, ['yongsin', 'huisin']),
      text: goodText(eokbu, element),
    },
    ...(care === undefined
      ? []
      : [
          {
            id: 'care' as const,
            label: '조심할 기운',
            value: roleNames(eokbu, ['gisin', 'gusin']),
            text: `${withTopic(elementLabel(care))} 이미 넉넉하거나 내 힘을 흩뜨리기 쉬운 기운이에요. 나쁜 일이 생긴다는 뜻이 아니라, 이 기운이 드는 때에는 한 번 더 살피고 천천히 가면 된다는 뜻이에요.`,
          },
        ]),
  ];
}

/** 용신을 정하지 않은 사주의 말. 보통의 사주로 볼 때의 답이 있으면 함께 적는다 */
function heldRow(tentative: EokbuYongsin | null): PlainRow {
  const element = tentative === null ? undefined : roleElement(tentative, 'yongsin');
  const guess =
    element === undefined
      ? ''
      : ` 보통의 사주로 본다면 ${elementLabel(element)}, ${ELEMENT_MEANINGS[element]}이 도움이 돼요.`;
  return {
    id: 'good',
    label: '도움이 되는 기운',
    value: element === undefined ? '하나로 정하기 어려움' : `${elementLabel(element)} (참고)`,
    text: `한 기운이 유난히 크게 모여서, 보는 법에 따라 답이 달라지는 사주예요.${guess}`,
  };
}

/** 태어난 계절에 맞는 기운 */
function seasonRow({ judgment }: YongsinReport, southern: boolean): PlainRow {
  const elements = [...new Set(judgment.yongsin.johu.primary.map((item) => item.element))];
  const note = southern
    ? ' 남반구에서 태어나 실제 계절은 반대예요. 여기서는 옛 책대로 북반구 계절로 봤어요.'
    : '';
  return {
    id: 'season',
    label: '계절에 맞는 기운',
    value: namesOf(elements) || '따로 없음',
    text: `태어난 달이 너무 차거나 덥지 않게 온도를 맞춰 주는 기운이에요.${note}`,
  };
}

/** 내 힘 */
function strengthRow({ judgment }: YongsinReport): PlainRow {
  const [value, text] = STRENGTH_TEXTS[judgment.strength.level];
  const { eokbu } = judgment.yongsin;
  const special = eokbu.status === 'decided' && 'special' in eokbu;
  return { id: 'strength', label: '내 힘', value, text: special ? SPECIAL_TEXT : text };
}

/** 보고서를 쉬운 말로 옮긴다 */
export function plainYongsinOf(report: YongsinReport, southern: boolean): PlainYongsin {
  const { eokbu } = report.judgment.yongsin;
  const element = eokbu.status === 'decided' ? roleElement(eokbu, 'yongsin') : undefined;
  const middle =
    element === undefined
      ? [heldRow(eokbu.status === 'held' ? eokbu.tentative : null)]
      : decidedRows(eokbu, element);
  return {
    rows: [strengthRow(report), ...middle, seasonRow(report, southern)],
    tip: element === undefined ? null : ELEMENT_WAYS[element],
  };
}
