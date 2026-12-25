/**
 * AI 다듬은 문장 검사 (T5.7): 카드 ID 근거, 새 판단(용어·한자·숫자), 금지 표현, 길이.
 * 규칙 원문을 그대로 돌려주면 표본 전부 통과해야 한다 (검사가 원문을 잘못 거르지 않는다).
 */
import { describe, expect, it } from 'vitest';

import type { RefineSentence, RefineTopicInput } from '../contract';

import { refinedTopicProblems } from './check';
import { sampleRequests } from './sample-requests';

const INPUT: RefineTopicInput = {
  topic: 'wealth',
  sentences: [
    { text: '내가 낳는 기운인 식상이 많은 사주예요.', cardIds: ['card-a'] },
    {
      text: '옛 책은 이럴 때 나를 돕는 기운인 인성이 그 힘을 다스려 준다고 봐요.',
      cardIds: ['card-b'],
    },
  ],
};

/** 다듬은 글 하나로 검사 */
function problemsOf(text: string, cardIds: readonly string[] = ['card-a', 'card-b']) {
  const output: RefineSentence[] = [{ text, cardIds }];
  return refinedTopicProblems(INPUT, output);
}

describe('출력 검사', () => {
  it('뜻을 지키고 근거를 남긴 글은 통과한다', () => {
    expect(
      problemsOf(
        '내가 낳는 기운인 식상이 많은 편이에요. 옛 책은 이럴 때 나를 돕는 인성이 그 힘을 다스려 준다고 봐요.',
      ),
    ).toEqual([]);
  });

  it('카드 ID가 없거나, 모르는 ID를 쓰거나, 입력 ID를 빼면 걸린다', () => {
    expect(problemsOf('식상이 많은 사주예요.', [])).toContain('no-card');
    expect(problemsOf('식상이 많은 사주예요.', ['card-a', 'card-b', 'card-x'])).toContain(
      'unknown-card',
    );
    expect(problemsOf('식상이 많은 사주예요.', ['card-a'])).toContain('missing-card');
  });

  it('입력에 없는 사주 용어·한자·숫자를 쓰면 새 판단으로 본다', () => {
    expect(problemsOf('식상이 많고 재성도 있어요.')).toContain('new-term');
    expect(problemsOf('식상(食傷)이 많은 사주예요.')).toContain('new-hanja');
    expect(problemsOf('식상이 많아 35세 무렵이 좋아요.')).toContain('new-number');
  });

  it('일상어와 겹치는 말은 용어로 보지 않는다', () => {
    expect(
      problemsOf('식상이 많은 사주예요. 나이와 상관없이 인성이 힘을 다스려 준다고 봐요.'),
    ).toEqual([]);
  });

  it('금지 표현·단정 어조를 쓰면 걸린다 (경고 포함)', () => {
    expect(problemsOf('식상이 많아 반드시 인성이 힘을 다스려 줘요.')).toContain('expression');
    expect(problemsOf('식상이 많아 인성이 힘을 다스려 줄 거예요.')).toContain('expression');
  });

  it('빈 글, 지나치게 긴 글은 걸린다', () => {
    expect(problemsOf('')).toEqual(['empty']);
    expect(refinedTopicProblems(INPUT, [])).toEqual(['empty']);
    expect(
      problemsOf(`식상이 많은 사주예요. ${'인성이 힘을 다스려 준다고 봐요. '.repeat(6)}`),
    ).toContain('too-long');
  });

  it('규칙 원문을 그대로 돌려주면 표본 전부 통과한다 (2026)', () => {
    const failed = sampleRequests([2026]).flatMap(({ caseId, profileId, request }) =>
      request.topics.flatMap((topic) => {
        const problems = refinedTopicProblems(topic, topic.sentences);
        return problems.length === 0 ? [] : [{ caseId, profileId, topic: topic.topic, problems }];
      }),
    );
    expect(failed).toEqual([]);
  });
});
