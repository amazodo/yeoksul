/**
 * 서비스 이름과 소개 (Q9 결정, T6.2). 코드·저장소 이름은 yeoksul 그대로 둔다.
 * 머리글·문서 제목·메타 정보가 이 값을 함께 쓴다.
 */

import { FEATURES } from './feature-flags';

/** 화면에 보이는 서비스 이름 */
export const SERVICE_NAME = '코도사';

/** 첫 화면 문서 제목의 꼬리 ('코도사 — 쉬운 말로 풀어 주는 사주') */
export const SERVICE_TAGLINE = '쉬운 말로 풀어 주는 사주';

/** 이미지에 적는 주소 (T18.7). 받은 사람이 찾아올 수 있게 한다 */
export const SERVICE_ADDRESS = 'yeoksul.vercel.app';

/** 검색·공유 미리보기 설명 */
export const SERVICE_DESCRIPTION =
  '생년월일시로 사주를 세우고, 타고난 모습과 오늘·이번 달·올해의 운을 쉬운 말로 풀어 주는 서비스';

/** 서비스 버전. 루트·apps/web package.json의 version과 같아야 한다 (site.test.ts가 본다, T7.8) */
export const SERVICE_VERSION = '1.1.0';

/** AI 회사의 보관 기간. AI에 보내는 것이 있을 때만 적는다 */
const AI_RETENTION_TEXT =
  'Anthropic은 받은 글과 답을 최대 30일 보관한 뒤 지웁니다(안전 검사에 걸리거나 법에 따라 필요하면 더 오래 보관합니다).';

/**
 * 개인정보 안내 (NFR-PRIV-02·03·06): 입력값을 서버로 보내지 않고, 켠 사람만 이 기기에 남기며, 이용 통계도 없다.
 * AI 다듬기에는 풀이 문장만, AI 상담에는 질문·대화·풀이 문장·계산 결과를 보낸다.
 * 둘 다 꺼 두어 AI에 보내는 것을 적은 문장도 보이지 않는다 (T17.4·T20.3, lib/feature-flags.ts).
 * 보관 기간은 Anthropic 안내를 따른다: https://privacy.claude.com/en/articles/7996866 (2026-12-27 확인)
 */
export function privacyTextOf(visible: Readonly<Record<'refine' | 'chat', boolean>>): string {
  return [
    '생년월일시와 출생지는 이 기기의 브라우저 안에서만 계산하고 서버로 보내지 않습니다.',
    "'이 기기에 기억하기'를 켰을 때만 이 브라우저에 남고, 언제든 지울 수 있습니다.",
    ...(visible.refine
      ? ['풀이를 읽기 쉽게 다듬을 때는 풀이 문장만 AI(Anthropic Claude)에 보냅니다.']
      : []),
    ...(visible.chat
      ? ['AI 상담에서는 질문과 대화, 풀이 문장, 사주 여덟 글자 같은 계산 결과를 보냅니다.']
      : []),
    ...(visible.refine || visible.chat ? [AI_RETENTION_TEXT] : []),
    '이용 통계도 모으지 않습니다.',
  ].join(' ');
}

/** 바닥글의 개인정보 안내 */
export const PRIVACY_TEXT = privacyTextOf(FEATURES);

/** 지원 브라우저 (NFR-WEB-07) */
export const SUPPORTED_BROWSERS_TEXT =
  '지원 브라우저: 아이폰 Safari, 안드로이드 Chrome·삼성 인터넷, 데스크톱 Chrome·Edge·Safari 최신 버전';

/** 출생지 좌표의 출처. 공공누리 제1유형은 출처를 적는 것이 조건이다 (DV-D30, T18.10) */
export const PLACE_SOURCE_TEXT =
  '출생지 좌표 출처: 기상청 동네예보 지점 좌표(위도, 경도) 정보, 공공누리 제1유형';

/** 면책 문구 (PRD 7.4): 화면 바닥글과 결과 이미지가 함께 쓴다 */
export const DISCLAIMER_TEXT =
  '이 서비스의 결과는 전통 역학 이론에 기반한 참고 정보이며, 과학적으로 검증된 예측이 아닙니다. 건강·법률·재정 등 중요한 결정은 해당 분야 전문가와 상담하세요.';
