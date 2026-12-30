/**
 * 궁합 이미지 그리기 (T10.6): 기록용 캔버스로 그린 글을 모아, 기본은 두 사람의 생년월일시가 없고
 * 풀이가 빠짐없이 들어가며, 모든 글줄이 폭 안에 들어가는지 확인한다.
 */
import { calculateSaju, type BirthInput } from '@yeoksul/engine';
import { describe, expect, it } from 'vitest';

import { LAYOUT } from '@/features/share/draw-base';
import { RecordingCanvas, rightEdge, TEST_THEME } from '@/features/share/recording-canvas';

import { drawGunghapCard, GUNGHAP_FILE, gunghapImageOf } from './draw-gunghap-card';
import { gunghapCardOf, NO_BIRTH, type GunghapCard } from './gunghap-card';

const MINE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};
const PARTNER: BirthInput = {
  date: { calendar: 'solar', year: 1988, month: 3, day: 12 },
  time: { known: true, hour: 9, minute: 10 },
  sex: 'male',
  place: { region: 'KR', name: '부산광역시 해운대구', longitude: 129.163594 },
};
/** 입력이 새면 보이는 글 */
const LEAK = /19\d\d년|\d+월|\d\d?:\d\d|종로|서울|해운대|부산/;

/** 두 사람의 이미지 내용 */
function cardOf(partner: BirthInput = PARTNER, birth = NO_BIRTH): GunghapCard {
  const [mine, other] = [MINE, partner].map((input) => {
    const outcome = calculateSaju(input);
    if (!outcome.ok) throw new Error(outcome.error.code);
    return outcome.result;
  });
  if (mine === undefined || other === undefined) throw new Error('계산 결과가 없습니다');
  return gunghapCardOf(
    { mine: MINE, partner },
    { mine, partner: other },
    { birth, mode: 'expert' },
  );
}

/** 그린 글과 높이. 줄이 나뉘어도 견줄 수 있게 띄어쓰기를 뺀 글도 준다 */
function draw(card: GunghapCard) {
  const canvas = new RecordingCanvas();
  const height = drawGunghapCard(canvas, card, TEST_THEME);
  const all = canvas.texts.map((item) => item.text).join('\n');
  return { canvas, height, all, joined: all.replace(/\s/gu, '') };
}

/** 여러 상대: 1980~2000년 */
const PARTNERS: readonly BirthInput[] = [1981, 1984, 1987, 1991, 1996, 1999].flatMap((year) =>
  [1, 4, 8, 11].map((month): BirthInput => ({
    ...PARTNER,
    date: { calendar: 'solar', year, month, day: 17 },
  })),
);

describe('궁합 이미지 그리기', () => {
  it('기본 이미지에는 두 사람의 생년월일시·출생지가 없고, 넣기로 고르면 높이가 늘어난다', () => {
    const plain = draw(cardOf());
    expect(plain.all).not.toMatch(LEAK);
    const both = draw(cardOf(PARTNER, { mine: true, partner: true }));
    expect(both.all).toMatch(/나: 양력 1990년 5월 15일/);
    expect(both.all).toMatch(/상대: 양력 1988년 3월 12일/);
    expect(both.height).toBeGreaterThan(plain.height);
  });

  it('두 사람의 일간·일지를 나, 상대 순서로 한자 웹폰트로 그린다', () => {
    const { canvas, all } = draw(cardOf());
    expect(all).toContain('궁합');
    const hanja = canvas.texts.filter((item) => item.font.includes('px ganji-test'));
    expect(hanja.map((item) => item.text).join('')).toBe('庚辰丙寅');
    expect(canvas.shapes.filter((shape) => shape === 'round-rect')).toHaveLength(4);
  });

  it('풀이·해 볼 방법·안내·면책 문구를 빠짐없이 그리고, 모든 글줄이 폭 안에 들어간다', () => {
    for (const partner of PARTNERS) {
      const card = cardOf(partner);
      const { canvas, joined } = draw(card);
      const points = card.sections.flatMap((section) => section.points);
      const expected = [
        ...points.flatMap((point) => [point.elements, point.reading, point.remedy]),
        ...card.notes,
        card.disclaimer,
      ].filter((text) => text !== null);
      for (const text of expected) expect(joined).toContain(text.replace(/\s/gu, ''));
      const overflow = canvas.texts.filter(
        (item) => rightEdge(canvas, item) > LAYOUT.pad + LAYOUT.content + 1,
      );
      expect(overflow).toEqual([]);
    }
  });

  it('파일 이름과 공유 제목에 입력값이 없고, 먼저 받을 한자는 네 글자다', () => {
    expect(GUNGHAP_FILE).toEqual({ name: 'kodosa-gunghap.png', title: '코도사 궁합' });
    expect(gunghapImageOf(cardOf()).hanja).toBe('庚辰丙寅');
  });
});
