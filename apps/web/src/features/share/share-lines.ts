/**
 * 결과 이미지의 풀이 네 줄 (T18.7): 나는, 일할 때는, 재물은, 지금은.
 * 결과 화면의 한눈에 보기와 주제별 풀이의 한마디를 그대로 쓴다.
 * '언제까지'(대운이 바뀌는 때)는 태어난 때를 짐작하게 하므로 넣지 않는다 (NFR-PRIV-01).
 */
import { glanceRowsOf, type GlanceSource } from '@/features/saju/glance';
import { topicBaseOf } from '@/features/saju/topic-base';

/** 이미지의 풀이 한 줄 */
export interface ShareLine {
  readonly label: string;
  readonly headline: string;
}

/** 결과 화면이 가진 값으로 네 줄을 만든다. 대운을 구할 수 없는 입력이면 '지금은'이 빠진다 */
export function shareLinesOf(source: GlanceSource): ShareLine[] {
  const glance = glanceRowsOf(source);
  const glanceLine = (id: 'self' | 'now') => glance.filter((row) => row.id === id);
  const topicLine = (topic: 'career' | 'wealth', label: string) => {
    const base = topicBaseOf(source.luck, topic);
    return base === null ? [] : [{ label, headline: base.headline }];
  };
  return [
    ...glanceLine('self'),
    ...topicLine('career', '일할 때는'),
    ...topicLine('wealth', '재물은'),
    ...glanceLine('now'),
  ].map(({ label, headline }) => ({ label, headline }));
}
