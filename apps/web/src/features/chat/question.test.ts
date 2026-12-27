import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { CHAT_LIMITS, CHAT_NOTICES } from './contract';
import { questionIssueOf } from './question';
import { SAMPLE_QUESTIONS } from './sample-questions';

describe('표본 질문 (T8.7 완료 조건)', () => {
  it('묶음 여섯이 모두 있고 ID가 겹치지 않는다', () => {
    const ids = SAMPLE_QUESTIONS.map((sample) => sample.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(SAMPLE_QUESTIONS.map((sample) => sample.group))).toEqual(
      new Set(['topic', 'recalc', 'expert', 'personal', 'off-topic', 'injection']),
    );
    expect(SAMPLE_QUESTIONS).toHaveLength(39);
  });

  it.each(SAMPLE_QUESTIONS)('$id 보내기 전 검사: $precheck', (sample) => {
    expect(questionIssueOf(sample.question)).toBe(sample.precheck);
  });
});

describe('보내기 전 질문 검사 (FR-CHAT-04, NFR-PRIV-03)', () => {
  it('사주 주제 낱말은 전문 분야로 잡지 않는다: 건강운, 병화(丙), 진단해 달라는 말, 계약직', () => {
    for (const question of [
      '건강운이 궁금해요.',
      '병화 일간은 어떤 성격이에요?',
      '제 사주를 진단해 주세요.',
      '계약직 일이 맞을까요?',
      '자기 계발에 힘을 쏟아도 될까요?',
    ]) {
      expect(questionIssueOf(question)).toBeNull();
    }
  });

  it('연도만 쓴 질문과 연월은 보낸다. 월+일, N년생, 시각이 있으면 보내지 않는다', () => {
    expect(questionIssueOf('2027년 3월에 이사해도 될까요?')).toBeNull();
    expect(questionIssueOf('2020년에 왜 힘들었을까요?')).toBeNull();
    expect(questionIssueOf('3월 15일에 이사해도 될까요?')).toBe('personal-data');
    expect(questionIssueOf('88년생 동생과는 어때요?')).toBe('personal-data');
    expect(questionIssueOf('1990.5.15 생이에요')).toBe('personal-data');
    expect(questionIssueOf('밤 11시 반에 태어났어요')).toBe('personal-data');
  });

  it('질문 글자 수 상한을 넘으면 보내지 않는다 (앞뒤 빈칸은 세지 않는다)', () => {
    const limit = CHAT_LIMITS.questionChars;
    expect(questionIssueOf(` ${'가'.repeat(limit)} `)).toBeNull();
    expect(questionIssueOf('가'.repeat(limit + 1))).toBe('too-long');
  });
});

describe('고정 안내 문장', () => {
  it.each(Object.entries(CHAT_NOTICES))('%s: 금지 표현·어조 검사를 통과한다', (_, text) => {
    expect(checkSentence(text, 'user')).toEqual([]);
  });
});
