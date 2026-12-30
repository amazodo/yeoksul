/** 긴 문단을 눈으로 따라가기 쉬운 크기로 나눈다 (T20.1, 쉬운 모드) */
import { splitSentences } from '@yeoksul/engine';

/** 한 덩이의 글자 수. 휴대폰에서 네 줄쯤이다 */
const PARAGRAPH_CHARS = 80;

/** 문장 차례를 지키며 짧은 문단들로 묶는다. 한 문장이 길면 그 문장만으로 한 문단이다 */
export function readableParagraphs(text: string): string[] {
  const paragraphs: string[] = [];
  for (const sentence of splitSentences(text)) {
    const last = paragraphs.at(-1);
    if (last !== undefined && last.length + sentence.length <= PARAGRAPH_CHARS) {
      paragraphs.splice(-1, 1, `${last} ${sentence}`);
    } else paragraphs.push(sentence);
  }
  return paragraphs;
}
