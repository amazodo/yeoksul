/** 쉬운 모드의 타고난 별 (T20.1): 신살 1군을 옛 이름과 한마디, 풀이로 적는다 */
import type { ChartAnalysis, PillarPosition } from '@yeoksul/engine';
import { PILLAR_POSITIONS } from '@yeoksul/engine';
import { getTopicRows } from '@yeoksul/knowledge/topics';

import { easyPillarListLabel } from './labels';

/** 별 하나 */
export interface EasyStar {
  readonly id: string;
  /** 옛 이름 (예: 도화살) */
  readonly name: string;
  readonly headline: string;
  readonly text: string;
  /** 어느 글자에 있는지 (예: '해·달의 글자') */
  readonly where: string;
}

/** 내 사주에 든 별. 같은 별이 여러 자리에 있으면 자리를 묶는다 */
export function easyStarsOf(analysis: Pick<ChartAnalysis, 'sinsal'>): EasyStar[] {
  return getTopicRows('topic-stars').flatMap(({ sinsal, name, headline, text }) => {
    const found = analysis.sinsal.filter((item) => item.kind === sinsal);
    if (found.length === 0) return [];
    const positions = new Set<PillarPosition>(found.flatMap((item) => item.positions));
    const where = easyPillarListLabel(PILLAR_POSITIONS.filter((item) => positions.has(item)));
    return [{ id: sinsal, name, headline, text, where }];
  });
}
