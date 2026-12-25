/**
 * 서버 로그 (T5.7, 서버 전용). 로깅 라이브러리 pino로 JSON 한 줄씩 남긴다.
 * 입력·출력 본문, 요청자 주소는 남기지 않는다 (NFR-PRIV-04). 남기는 것은 상태·까닭·시간·토큰 수뿐이다.
 */
import pino from 'pino';

/** 서버 로거 */
export const serverLogger = pino({ name: 'yeoksul-web', level: process.env.LOG_LEVEL ?? 'info' });
