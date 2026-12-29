'use client';

import type { BirthInput, CalculationResult, ChartAnalysis } from '@yeoksul/engine';
import { useState } from 'react';

import { BirthToggle, ShareImagePanel } from '@/components/share/share-image-panel';
import type { GlanceSource } from '@/features/saju/glance';
import { shareCardOf } from '@/features/share/share-card';
import { SAJU_FILE, sajuImageOf } from '@/features/share/share-image';
import { shareLinesOf } from '@/features/share/share-lines';

interface ShareSectionProps {
  readonly input: BirthInput;
  readonly result: CalculationResult;
  readonly analysis: ChartAnalysis;
  /** 풀이 네 줄의 재료 */
  readonly reading: GlanceSource;
}

/**
 * 결과 이미지 (T6.3, FR-SHARE-01): 풀이 네 줄(T18.7)·원국표·오행 분포·요약을 이미지로 만들어 공유하거나 저장한다.
 * 생년월일시·출생지는 고를 때만 넣고, 이미지는 이 기기에서만 만든다 (NFR-PRIV-01·02).
 */
export function ShareSection(props: ShareSectionProps) {
  const [includeBirth, setIncludeBirth] = useState(false);
  const lines = shareLinesOf(props.reading);
  const card = shareCardOf(props.input, props.result, props.analysis, { includeBirth, lines });
  return (
    <ShareImagePanel
      titleId="share-title"
      title="결과 이미지"
      contentKey={JSON.stringify(card)}
      source={sajuImageOf(card)}
      file={SAJU_FILE}
      alt={`결과 이미지 미리보기: 풀이 네 줄, 원국표, 오행 분포, 요약${includeBirth ? ', 생년월일시·출생지' : ''}`}
      includeBirth={String(includeBirth)}
    >
      <p className="text-sm text-muted-foreground">
        풀이 네 줄과 원국표, 오행 분포를 이미지로 만들어요. 이미지는 이 기기에서만 만들고 서버로
        보내지 않아요. 생년월일시·성별·출생지는 고를 때만 넣어요.
      </p>
      <BirthToggle
        label="생년월일시·성별·출생지 넣기"
        checked={includeBirth}
        onChange={setIncludeBirth}
      />
    </ShareImagePanel>
  );
}
