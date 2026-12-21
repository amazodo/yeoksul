import { calculateSaju, type BirthInput, type CalculationOutcome } from '@yeoksul/engine';

/** 계산 결과와 걸린 시간 */
export interface TimedCalculation {
  readonly outcome: CalculationOutcome;
  /** 브라우저에서 계산에 걸린 시간 (밀리초, NFR-WEB-05) */
  readonly elapsedMs: number;
}

/** 브라우저에서 사주를 계산하고 걸린 시간을 잰다 (입력은 서버로 보내지 않는다, NFR-PRIV-02) */
export function timedCalculation(input: BirthInput): TimedCalculation {
  const started = performance.now();
  const outcome = calculateSaju(input);
  return { outcome, elapsedMs: performance.now() - started };
}
