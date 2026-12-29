/**
 * 내려받는 사주 풀이 글 (T17.3): 화면의 풀이와 계산 결과를 글 파일 하나로 만든다.
 * 사용자가 평소 쓰는 AI에 올려 이어서 물어볼 수 있게, 맨 앞에 AI에게 주는 부탁을 적는다.
 * 글은 이 기기에서만 만든다 (NFR-PRIV-02)
 */
import { calendarDateOf } from '@yeoksul/engine';

import { DISCLAIMER_TEXT, SERVICE_NAME } from '@/lib/site';

import { koreaDayNumberOf } from '../daypick/use-korea-today';

import {
  chartSection,
  daeunSection,
  glanceSection,
  momentSections,
  seunSection,
  termSections,
  topicSections,
  yongsinSection,
  type SajuTextSource,
  type TextSection,
} from './saju-text-parts';

/** 달과 날의 자릿수 (파일 이름) */
const DATE_DIGITS = 2;

/** 파일을 받은 사람이 먼저 읽을 말 */
const GUIDE_SECTION: TextSection = {
  title: '이 파일을 쓰는 법',
  lines: [
    '평소 쓰는 AI(챗GPT, 클로드, 제미나이 등)에 이 파일을 올리거나 글을 붙여 넣고, 궁금한 것을 물어보세요.',
    '예) 올해 하반기에 직장을 옮겨도 괜찮을까요? / 이번 달에는 무엇을 조심하면 좋을까요?',
    '생년월일시와 태어난 곳은 넣지 않았어요. 다만 여덟 글자로 태어난 때를 짐작할 수 있으니, 여럿이 보는 곳에는 올리지 마세요.',
  ],
};

/** AI에게 주는 부탁 */
const REQUEST_SECTION: TextSection = {
  title: 'AI에게 주는 부탁',
  lines: [
    '너는 사주 풀이를 읽고 내 질문에 답해 주는 상담가야.',
    '여덟 글자, 용신, 대운, 세운은 아래에 적힌 값을 그대로 쓰고 다시 계산하지 마.',
    '아래 풀이를 바탕으로 쉬운 말로 답하고, 여기에 없는 내용은 네 해석이라고 밝혀 줘.',
    '앞일을 단정하지 말고, 건강·법률·돈이 걸린 결정은 전문가에게 물어보라고 말해 줘.',
  ],
};

/** 묶음 하나를 글로 */
function sectionText({ title, lines }: TextSection): string {
  return [`[${title}]`, ...lines].join('\n');
}

/** 만든 날 (한국 날짜) */
function madeDateOf(source: SajuTextSource) {
  return calendarDateOf(koreaDayNumberOf(source.timeline.now.epochMilliseconds));
}

/** 파일 이름 'kodosa-saju-20261229.txt' (개인정보 없음) */
export function sajuFileNameOf(source: SajuTextSource): string {
  const { year, month, day } = madeDateOf(source);
  const digits = [month, day].map((value) => String(value).padStart(DATE_DIGITS, '0'));
  return `kodosa-saju-${String(year)}${digits.join('')}.txt`;
}

/** 내려받는 글 전체 */
export function sajuTextOf(source: SajuTextSource): string {
  const { year, month, day } = madeDateOf(source);
  const sections: TextSection[] = [
    GUIDE_SECTION,
    REQUEST_SECTION,
    glanceSection(source),
    chartSection(source),
    ...momentSections(source),
    ...topicSections(source),
    yongsinSection(source),
    ...daeunSection(source),
    ...seunSection(source),
    ...termSections(source),
    { title: '안내', lines: [DISCLAIMER_TEXT] },
  ];
  const head = `${SERVICE_NAME} 사주 풀이\n만든 날: ${String(year)}년 ${String(month)}월 ${String(day)}일`;
  return `${[head, ...sections.map(sectionText)].join('\n\n')}\n`;
}
