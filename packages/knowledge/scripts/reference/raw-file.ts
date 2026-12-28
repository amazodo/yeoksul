/**
 * 내려받아 raw/에 둔 원본 파일을 읽는다 (원본은 커밋하지 않고 이름과 SHA-256을 메타의 note에 적는다).
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { datasetDirectory } from './dataset-writer';

/** 읽은 원본: 내용과 메타에 적을 한마디 */
export interface RawFile {
  readonly text: string;
  readonly label: string;
}

/** raw/ 안의 파일 하나. 없으면 어디에 둘지 알린다 */
export function readRawFile(datasetId: string, name: string): RawFile {
  const path = join(datasetDirectory(datasetId), 'raw', name);
  if (!existsSync(path)) throw new Error(`원본을 먼저 내려받아 두세요: ${path}`);
  const content = readFileSync(path);
  const sha256 = createHash('sha256').update(content).digest('hex');
  return {
    text: content.toString('utf8').replace(/^\uFEFF/, ''),
    label: `${name} (sha256 ${sha256})`,
  };
}
