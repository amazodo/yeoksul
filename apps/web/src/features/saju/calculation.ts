import {
  calculateSaju,
  type BirthInput,
  type CalculationOptions,
  type CalculationOutcome,
} from '@yeoksul/engine';

/** 계산 결과와 걸린 시간 */
export interface TimedCalculation {
  readonly outcome: CalculationOutcome;
  /** 브라우저에서 계산에 걸린 시간 (밀리초, NFR-WEB-05) */
  readonly elapsedMs: number;
}

/**
 * 브라우저에서 사주를 계산하고 걸린 시간을 잰다 (입력은 서버로 보내지 않는다, NFR-PRIV-02).
 * options는 전문가 설정(학파 프로파일·자시·진태양시, T2.6)이고 생략하면 기본 프로파일로 계산한다.
 */
export function timedCalculation(
  input: BirthInput,
  options: CalculationOptions = {},
): TimedCalculation {
  const started = performance.now();
  const outcome = calculateSaju(input, options);
  return { outcome, elapsedMs: performance.now() - started };
}
