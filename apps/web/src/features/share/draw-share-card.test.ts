/**
 * 결과 이미지 그리기 (T6.3): 기록용 캔버스로 그린 글을 모아, 기본은 생년월일시가 없고
 * 한자는 한자 웹폰트로, 모든 글줄이 폭 안에 들어가는지 확인한다.
 */
import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import {
  drawShareCard,
  LAYOUT,
  wrapText,
  type ShareCanvas,
  type ShareTheme,
} from './draw-share-card';
import { shareCardOf } from './share-card';

/** 그린 글 한 줄 */
interface DrawnText {
  readonly text: string;
  readonly x: number;
  readonly font: string;
  readonly align: CanvasTextAlign;
}

/** 그린 글을 기록하는 캔버스. 글 폭은 글자 수 × 글자 크기로 어림한다 */
class RecordingCanvas implements ShareCanvas {
  fillStyle: string | CanvasGradient | CanvasPattern = '';
  strokeStyle: string | CanvasGradient | CanvasPattern = '';
  lineWidth = 1;
  font = '';
  textAlign: CanvasTextAlign = 'start';
  textBaseline: CanvasTextBaseline = 'alphabetic';
  readonly texts: DrawnText[] = [];
  /** 글 말고 그린 것 (칸·막대) */
  readonly shapes: string[] = [];
  fillRect() {
    this.shapes.push('rect');
  }
  beginPath() {
    this.shapes.push('path');
  }
  roundRect() {
    this.shapes.push('round-rect');
  }
  fill() {
    this.shapes.push('fill');
  }
  stroke() {
    this.shapes.push('stroke');
  }
  fillText(text: string, x: number) {
    this.texts.push({ text, x, font: this.font, align: this.textAlign });
  }
  measureText(text: string): TextMetrics {
    const size = Number(/(\d+)px/.exec(this.font)?.[1] ?? '10');
    return { width: text.length * size } as TextMetrics;
  }
}

const THEME: ShareTheme = {
  palette: {
    background: 'bg',
    foreground: 'fg',
    muted: 'muted',
    border: 'border',
    primary: 'primary',
    track: 'track',
    cell: { wood: 'c1', fire: 'c2', earth: 'c3', metal: 'c4', water: 'c5' },
    bar: { wood: 'b1', fire: 'b2', earth: 'b3', metal: 'b4', water: 'b5' },
  },
  fonts: { sans: 'sans-test', hanja: 'hanja-test' },
};

const SAMPLE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 그린 글과 높이 */
function draw(input: BirthInput, includeBirth: boolean) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  const { result } = outcome;
  const analysis = analyzeChart(
    result.pillars,
    getSchoolProfile(result.options.profileId).tableVariants,
  );
  const canvas = new RecordingCanvas();
  const height = drawShareCard(
    canvas,
    shareCardOf(input, result, analysis, { includeBirth }),
    THEME,
  );
  return { canvas, height, all: canvas.texts.map((item) => item.text).join('\n') };
}

/** 글줄의 오른쪽 끝 (정렬 기준에 따라) */
function rightEdge(canvas: RecordingCanvas, item: DrawnText): number {
  canvas.font = item.font;
  const width = canvas.measureText(item.text).width;
  if (item.align === 'right') return item.x;
  return item.align === 'center' ? item.x + width / 2 : item.x + width;
}

describe('결과 이미지 그리기', () => {
  it('기본 이미지에는 생년월일시·출생지가 없고, 넣기로 고르면 있다', () => {
    expect(draw(SAMPLE, false).all).not.toMatch(/1990|14:30|종로|5월 15일/);
    expect(draw(SAMPLE, true).all).toMatch(/1990년 5월 15일 14:30/);
  });

  it('서비스 이름·제목·간지 여덟 글자를 그리고, 간지는 한자 웹폰트로', () => {
    const { canvas, all } = draw(SAMPLE, false);
    expect(all).toContain('코도사');
    expect(all).toContain('사주 원국');
    const hanja = canvas.texts.filter((item) => item.font.includes('px hanja-test'));
    expect(hanja.map((item) => item.text).join('')).toBe('癸未庚辰辛巳庚午');
  });

  it('모든 글줄이 이미지 폭(좌우 여백 안)에 들어가고, 높이는 내용을 따른다', () => {
    const { canvas, height } = draw(SAMPLE, true);
    const overflow = canvas.texts.filter(
      (item) => rightEdge(canvas, item) > LAYOUT.pad + LAYOUT.content + 1,
    );
    expect(overflow).toEqual([]);
    expect(height).toBeGreaterThan(1200);
    expect(height).toBeLessThan(2400);
    expect(draw(SAMPLE, true).height).toBeGreaterThan(draw(SAMPLE, false).height);
  });

  it('시각을 모르면 시주 두 칸에 시각 모름', () => {
    const { canvas } = draw({ ...SAMPLE, time: { known: false } }, false);
    expect(canvas.texts.filter((item) => item.text === '시각 모름')).toHaveLength(2);
    // 칸 8개는 시각을 몰라도 모두 그린다 (빈 칸도 테두리)
    expect(canvas.shapes.filter((shape) => shape === 'round-rect')).toHaveLength(8);
  });

  it('줄 나누기: 띄어쓰기 단위, 넘치는 낱말은 글자 단위', () => {
    const canvas = new RecordingCanvas();
    canvas.font = '400 10px x';
    expect(wrapText(canvas, '가나 다라 마바', 50)).toEqual(['가나 다라', '마바']);
    expect(wrapText(canvas, '가나다라마바사아', 30)).toEqual(['가나다', '라마바', '사아']);
  });
});
