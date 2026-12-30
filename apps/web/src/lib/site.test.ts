/**
 * 서비스 안내 상수 (T7.8): 버전이 package.json과 같고, 바닥글 안내가 표현 검사를 통과한다
 */
import { readFileSync } from 'node:fs';

import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { FEATURES } from './feature-flags';
import {
  DISCLAIMER_TEXT,
  PLACE_SOURCE_TEXT,
  PRIVACY_TEXT,
  privacyTextOf,
  SERVICE_VERSION,
  SUPPORTED_BROWSERS_TEXT,
} from './site';

/** package.json의 version 읽기 */
function packageVersion(relativePath: string): unknown {
  const text = readFileSync(new URL(relativePath, import.meta.url), 'utf8');
  return (JSON.parse(text) as { version?: unknown }).version;
}

describe('서비스 안내 (T7.8)', () => {
  it('버전은 루트와 apps/web package.json의 version과 같다', () => {
    expect(packageVersion('../../../../package.json')).toBe(SERVICE_VERSION);
    expect(packageVersion('../../package.json')).toBe(SERVICE_VERSION);
  });

  it('바닥글 안내는 표현 검사를 통과한다 (경고 포함)', () => {
    const sentences = [
      DISCLAIMER_TEXT,
      privacyTextOf({ refine: true, chat: true }),
      privacyTextOf({ refine: false, chat: false }),
      SUPPORTED_BROWSERS_TEXT,
      PLACE_SOURCE_TEXT,
    ];
    expect(sentences.flatMap((sentence) => checkSentence(sentence, 'user'))).toEqual([]);
  });

  it('개인정보 안내는 서버로 보내지 않음, 켰을 때만 남음, 이용 통계 없음을 함께 말한다 (NFR-PRIV-02·06)', () => {
    expect(PRIVACY_TEXT).toContain('서버로 보내지 않습니다');
    expect(PRIVACY_TEXT).toContain("'이 기기에 기억하기'를 켰을 때만");
    expect(PRIVACY_TEXT).toContain('이용 통계도 모으지 않습니다');
  });

  it('AI 다듬기가 보내는 것(풀이 문장만)은 다듬기를 켰을 때만 적는다 (NFR-PRIV-03, T8.6, T20.3)', () => {
    const sends = '풀이 문장만 AI';
    expect(privacyTextOf({ refine: true, chat: false })).toContain(sends);
    expect(privacyTextOf({ refine: false, chat: true })).not.toContain(sends);
    expect(PRIVACY_TEXT.includes(sends)).toBe(FEATURES.refine);
  });

  it('AI 회사의 보관 기간은 AI에 보내는 것이 있을 때만 적는다 (Anthropic 안내, 2026-12-27 확인)', () => {
    const keeps = '최대 30일 보관한 뒤 지웁니다';
    expect(privacyTextOf({ refine: true, chat: false })).toContain(keeps);
    expect(privacyTextOf({ refine: false, chat: true })).toContain(keeps);
    expect(privacyTextOf({ refine: false, chat: false })).not.toMatch(/AI|Anthropic/);
  });

  it('AI 상담이 보내는 것은 상담을 보일 때만 적는다 (ADR-0005, T17.4)', () => {
    const sends = '사주 여덟 글자 같은 계산 결과를 보냅니다';
    expect(privacyTextOf({ refine: true, chat: true })).toContain(sends);
    expect(privacyTextOf({ refine: true, chat: false })).not.toContain('상담');
    expect(PRIVACY_TEXT.includes(sends)).toBe(FEATURES.chat);
  });
});
