/**
 * 웹폰트(Noto Serif KR·TC) 조각에 없는 원문 간체자 → 같은 글자의 정자.
 * 지식 데이터는 원문 표기를 그대로 두고(T1.11), 화면에 낼 때만 바꾼다.
 * 글리프 e2e가 이 표를 거친 글자로 웹폰트 조각을 검사한다.
 */
export const WEBFONT_HANJA_FORMS: ReadonlyMap<string, string> = new Map([
  ['穑', '穡'], // 稼穑: 『滴天髓阐微』(DV-D33) 전왕격 이름
  ['绶', '綬'], // 印绶: 『滴天髓阐微』(DV-D33) 인용
]);

/** 바꿀 글자를 한 번에 찾는 패턴 */
const MISSING_HANJA_PATTERN = new RegExp(`[${[...WEBFONT_HANJA_FORMS.keys()].join('')}]`, 'gu');

/** 화면에 낼 글: 웹폰트에 없는 간체자를 정자로 바꾼다 */
export function webfontText(text: string): string {
  return text.replace(
    MISSING_HANJA_PATTERN,
    (character) => WEBFONT_HANJA_FORMS.get(character) ?? character,
  );
}
