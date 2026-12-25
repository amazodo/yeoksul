/**
 * Q3 1차 대조(T3.11)의 AI 모의 자문 판정 읽기와 값 묶기. q3-panel.test.ts와 역할 정의 옵션 측정(T4.3)이 함께 쓴다.
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { FOLLOW_GYEOKGUK, REGULAR_GYEOKGUK } from '@yeoksul/knowledge';

import type { ProfileJudgment } from './profile-comparison';
import {
  elementOfJudgment,
  groupOfGyeokguk,
  specialKindsOf,
  structureOutcome,
  type StructureJudgmentKind,
} from './structure-match';

/** 데이터셋 폴더 */
const DATASET_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/ai-panel-judgments',
);

/** AI 판정자 셋 */
export const EXPERTS = ['ai-p1', 'ai-p2', 'ai-r1'] as const;
/** 종격 묶음 */
export const FOLLOW_CLASS = 'jong';
/** 판단 보류 값 */
export const UNDECIDED = 'undecided';
/** 다수 의견이 되는 판정자 수 (셋 중 둘) */
const MAJORITY_VOTES = 2;

/** 판정 한 줄 */
export interface PanelRow {
  readonly caseId: string;
  readonly expert: string;
  readonly item: string;
  readonly value: string;
  readonly method: string;
}

/** 판정 표를 읽는다 (따옴표 없는 단순 CSV) */
export function readPanel(): PanelRow[] {
  const [header = '', ...lines] = readFileSync(join(DATASET_DIR, 'judgments.csv'), 'utf8')
    .trim()
    .split(/\r?\n/);
  const columns = header.split(',');
  return lines.map((line) => {
    const cells = new Map(line.split(',').map((cell, at) => [columns[at] ?? '', cell]));
    const cell = (name: string) => cells.get(name) ?? '';
    return {
      caseId: cell('caseId'),
      expert: cell('expert'),
      item: cell('item'),
      value: cell('value'),
      method: cell('method'),
    };
  });
}

/** 같은 판단으로 묶는 값: 강약 3단계(보류=경계), 정격은 십신 묶음, 종격은 하나, 용신 계열은 오행 */
export function classOf(item: StructureJudgmentKind, value: string): string {
  if (item === 'strength') return value === UNDECIDED ? 'balanced' : value.replace(/^extreme-/, '');
  if (value === UNDECIDED) return UNDECIDED;
  if (item !== 'gyeokguk') return elementOfJudgment(value);
  if (FOLLOW_GYEOKGUK.some((kind) => kind === value)) return FOLLOW_CLASS;
  const regular = REGULAR_GYEOKGUK.find((name) => name === value);
  return regular === undefined ? value : groupOfGyeokguk(regular);
}

/** 판정자 셋의 묶음 값 중 둘 이상이 고른 것 (없으면 undefined) */
export function majorityOf(classes: readonly string[]): string | undefined {
  return classes.find((cls) => classes.filter((other) => other === cls).length >= MAJORITY_VOTES);
}

/** 엔진이 그 묶음과 같은 판단인지 (용신은 조후 주용신도 맞춰 본다) */
export function engineHolds(
  judgment: ProfileJudgment,
  item: StructureJudgmentKind,
  cls: string,
): boolean {
  if (item === 'gyeokguk' && cls === FOLLOW_CLASS) {
    return specialKindsOf(judgment).some((kind) => kind.startsWith(FOLLOW_CLASS));
  }
  if (item === 'gyeokguk' && cls === UNDECIDED) return specialKindsOf(judgment).length > 0;
  return structureOutcome(judgment, item, cls).holds;
}

/** 명조 하나·항목 하나의 판정자 셋 묶음 값 */
export function panelClassesOf(
  rows: readonly PanelRow[],
  caseId: string,
  item: StructureJudgmentKind,
): string[] {
  return EXPERTS.map((expert) => {
    const value =
      rows.find((row) => row.caseId === caseId && row.expert === expert && row.item === item)
        ?.value ?? UNDECIDED;
    return classOf(item, value);
  });
}
