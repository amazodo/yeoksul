/**
 * 강약·용신·격국 판단 하나를 학파 프로파일 판단(T3.3~T3.8)과 맞춘다 (T3.10, data/reference/classical-charts).
 * 어휘는 T3.2 chart-judgments. 강약의 극강·극약은 강·약으로 친다. 격국 십신 묶음(siksang 등)은 그 묶음의 격과 맞으면,
 * 특수격(종격·전왕·화기)은 특수 구조 보류의 이름과 같으면 일치다. 용신은 억부 용신(보류면 잠정 용신, T9.1)이나 조후 주용신의 오행과 같으면 일치다.
 */
import {
  FOLLOW_GYEOKGUK,
  UNDECIDED_JUDGMENT,
  YONGSIN_JUDGMENT_KINDS,
  type FiveElement,
  type RegularGyeokguk,
  type Stem,
  type TenGodGroup,
  type YongsinRole,
} from '@yeoksul/knowledge';

import { stemAttributes } from '../ganji/attributes';
import { tenGodGroupOf } from '../ganji/ten-gods';
import type { JudgmentOutcome } from './judgment-match';
import type { ProfileJudgment } from './profile-comparison';
import type { EokbuJudgment } from './special-structures';

/** 강약·용신·격국 판단 항목 (T3.2 어휘) */
export type StructureJudgmentKind =
  'strength' | 'gyeokguk' | (typeof YONGSIN_JUDGMENT_KINDS)[number];

/** 용신을 맞춘 판단: 억부 / 보류한 사주의 잠정 용신 / 조후 주용신 */
export type YongsinMatchMethod = 'eokbu' | 'tentative' | 'johu';

/** 강약·용신·격국 판단의 대조 결과 */
export interface StructureOutcome extends JudgmentOutcome {
  /** 원문 용신과 같은 판단 (억부(또는 잠정)·조후 둘 다 맞을 수 있다, 다른 항목은 빈 배열) */
  readonly methods: readonly YongsinMatchMethod[];
}

/** 원문 극강·극약 → 엔진 강약 */
const EXTREME_PREFIX = /^extreme-/;

/** 특수격: 종격·전왕·화기 */
export function isSpecialGyeokguk(value: string): boolean {
  return FOLLOW_GYEOKGUK.some((kind) => kind === value) || /^(jeonwang|hwagi)\./.test(value);
}

/** 판단 값(천간 한자 또는 오행) → 오행 */
export function elementOfJudgment(value: string): FiveElement {
  return value.length === 1 ? stemAttributes(value as Stem).element : (value as FiveElement);
}

/** 격 이름 → 십신 묶음 (건록·양인은 비겁) */
export function groupOfGyeokguk(name: RegularGyeokguk): TenGodGroup {
  return name === 'geollok' || name === 'yangin' ? 'bigeop' : tenGodGroupOf(name);
}

/** 억부 판단에서 오행이 맡은 역할 (보류면 undefined) */
export function roleOfElement(eokbu: EokbuJudgment, element: FiveElement): YongsinRole | undefined {
  if (eokbu.status !== 'decided') return undefined;
  return eokbu.roles.find((item) => item.element === element)?.role;
}

/** 억부 판단에서 역할을 맡은 오행 (보류면 status) */
function roleValue(eokbu: EokbuJudgment, role: YongsinRole): string {
  if (eokbu.status !== 'decided') return eokbu.status;
  return eokbu.roles.find((item) => item.role === role)?.element ?? '';
}

/** 특수 구조의 이름들: 보류이거나 전왕 순세 용신일 때 (아니면 빈 배열) */
export function specialKindsOf(judgment: ProfileJudgment): string[] {
  const { eokbu } = judgment.yongsin;
  return 'special' in eokbu ? eokbu.special.map((item) => item.kind) : [];
}

/** 강약: 원문 보류는 엔진 경계와 같다고 본다 */
function strengthOutcome(judgment: ProfileJudgment, value: string): StructureOutcome {
  const actual = judgment.strength.level;
  const expected = value === UNDECIDED_JUDGMENT ? 'balanced' : value.replace(EXTREME_PREFIX, '');
  return { holds: actual === expected, actual, methods: [] };
}

/** 격국: 특수격은 특수 구조 이름, 정격은 취격 결과(묶음 포함) */
function gyeokgukOutcome(judgment: ProfileJudgment, value: string): StructureOutcome {
  const kinds = specialKindsOf(judgment);
  if (isSpecialGyeokguk(value)) {
    return { holds: kinds.includes(value), actual: kinds.join('+'), methods: [] };
  }
  const actual = judgment.gyeokguk.gyeokguk;
  const holds = value === actual || value === groupOfGyeokguk(actual);
  return { holds, actual, methods: [] };
}

/** 보류한 사주의 잠정 용신 오행 (없으면 undefined, T9.1) */
function tentativeElementOf(eokbu: EokbuJudgment): FiveElement | undefined {
  if (eokbu.status !== 'held') return undefined;
  return eokbu.tentative?.roles.find((item) => item.role === 'yongsin')?.element;
}

/** 용신 대조에 적는 엔진 값: 억부, 보류면 잠정, 조후 주용신 */
function yongsinActual({ eokbu, johu }: ProfileJudgment['yongsin']): string {
  const tentative = tentativeElementOf(eokbu);
  const stems = johu.primary.map((item) => item.stem).join('');
  return [
    `eokbu:${roleValue(eokbu, 'yongsin')}`,
    ...(tentative === undefined ? [] : [`tentative:${tentative}`]),
    `johu:${stems}`,
  ].join(' ');
}

/** 용신·희신·기신: 원문 보류는 엔진 억부 보류와 같다고 본다. 용신은 조후 주용신도 맞춰 본다 */
function roleOutcome(
  judgment: ProfileJudgment,
  role: (typeof YONGSIN_JUDGMENT_KINDS)[number],
  value: string,
): StructureOutcome {
  const { eokbu, johu } = judgment.yongsin;
  const actual =
    role === 'yongsin' ? yongsinActual(judgment.yongsin) : `eokbu:${roleValue(eokbu, role)}`;
  if (value === UNDECIDED_JUDGMENT) {
    return { holds: eokbu.status !== 'decided', actual, methods: [] };
  }
  const element = elementOfJudgment(value);
  const methods: YongsinMatchMethod[] = [];
  if (roleOfElement(eokbu, element) === role) methods.push('eokbu');
  if (role === 'yongsin' && tentativeElementOf(eokbu) === element) methods.push('tentative');
  if (role === 'yongsin' && johu.primary.some((item) => item.element === element)) {
    methods.push('johu');
  }
  return { holds: methods.length > 0, actual, methods };
}

/** 강약·용신·격국 판단 하나를 프로파일 판단과 맞춘다 */
export function structureOutcome(
  judgment: ProfileJudgment,
  kind: StructureJudgmentKind,
  value: string,
): StructureOutcome {
  if (kind === 'strength') return strengthOutcome(judgment, value);
  if (kind === 'gyeokguk') return gyeokgukOutcome(judgment, value);
  return roleOutcome(judgment, kind, value);
}
