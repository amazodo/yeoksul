/**
 * 시험용 기록 캔버스 (T6.3, T10.6에서 나눔): 그린 글을 모아 내용과 폭을 확인한다. 화면 코드에서는 쓰지 않는다.
 */
import { LAYOUT_HALVES, type ShareCanvas, type ShareTheme } from './draw-base';

/** 그린 글 한 줄 */
export interface DrawnText {
  readonly text: string;
  readonly x: number;
  readonly font: string;
  readonly align: CanvasTextAlign;
}

/** 그린 글을 기록하는 캔버스. 글 폭은 글자 수 × 글자 크기로 어림한다 */
export class RecordingCanvas implements ShareCanvas {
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

/** 시험용 색과 글꼴 */
export const TEST_THEME: ShareTheme = {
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
  fonts: { sans: 'sans-test', hanja: 'hanja-test', ganji: 'ganji-test' },
};

/** 글줄의 오른쪽 끝 (정렬 기준에 따라) */
export function rightEdge(canvas: RecordingCanvas, item: DrawnText): number {
  canvas.font = item.font;
  const width = canvas.measureText(item.text).width;
  if (item.align === 'right') return item.x;
  return item.align === 'center' ? item.x + width / LAYOUT_HALVES : item.x + width;
}
