/**
 * 테스트·측정용 표본 요청 (T5.7): 고전 명조 250개 + 판정지 명조 24개 × 학파 프로파일(지금 프로파일을 돌려 가며),
 * 쉬운 모드 조립 결과(원국 5주제 + 올해 운 한 해)를 다듬기 요청으로 바꾼다. 대운 없이 세운만 본다 (T5.6 전수 검사와 같다).
 * 엔진 테스트 표본을 그대로 쓰려고 상대 경로로 읽는다 (화면 코드는 이 파일을 들여오지 않는다).
 */
import {
  assembleInterpretation,
  profileFactsOf,
  type FourPillars,
  type ProfileFacts,
} from '@yeoksul/engine';
import { listSchoolProfiles } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';

import { loadClassicalCharts } from '../../../../../../packages/engine/src/chart/classical-charts.fixture';
import { q3SheetCases } from '../../../../../../packages/engine/src/chart/q3-sheet.fixture';
import { refineRequestOf, type RefineRequest } from '../contract';

/** 표본 요청 하나: 명조 ID와 지금 프로파일 */
export interface SampleRequest {
  readonly caseId: string;
  readonly profileId: string;
  readonly year: number;
  readonly request: RefineRequest;
}

/** 표본 명조 (ID와 사주) */
export function sampleCharts(): { caseId: string; pillars: FourPillars }[] {
  return [
    ...[...loadClassicalCharts().charts].map(([caseId, pillars]) => ({ caseId, pillars })),
    ...q3SheetCases().map((item) => ({ caseId: item.sheetId, pillars: item.pillars })),
  ];
}

/** 지금 프로파일을 앞에 두고 나머지를 뒤에 둔다 */
function rotate(facts: readonly ProfileFacts[], index: number): [ProfileFacts, ...ProfileFacts[]] {
  const current = facts[index];
  if (current === undefined) throw new Error(`프로파일 ${String(index)} 없음`);
  return [current, ...facts.filter((_, other) => other !== index)];
}

/** 명조 × 프로파일 × 해마다 쉬운 모드 다듬기 요청 */
export function sampleRequests(years: readonly number[]): SampleRequest[] {
  const cards = listRuleCards();
  const profiles = listSchoolProfiles();
  return sampleCharts().flatMap(({ caseId, pillars }) =>
    years.flatMap((year) => {
      const facts = profiles.map((profile) =>
        profileFactsOf(pillars, profile, [{ year, daeun: null, handover: false }]),
      );
      return profiles.flatMap((profile, index) => {
        const topics = assembleInterpretation({
          cards,
          profiles: rotate(facts, index),
          mode: 'easy',
        });
        const request = refineRequestOf(topics);
        return request === null ? [] : [{ caseId, profileId: profile.id, year, request }];
      });
    }),
  );
}
