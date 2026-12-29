import type { GyeokgukResult, JohuYongsin, StrengthAnalysis } from '@yeoksul/engine';
import { YONGSIN_ROLES } from '@yeoksul/knowledge';
import type { ReactNode } from 'react';

import { unknownTimeBasis } from '@/features/birth-form/day-periods';
import { elementLabel } from '@/features/saju/labels';
import {
  ELEMENT_PLACE_LABELS,
  GYEOKGUK_LABELS,
  GYEOKGUK_OUTCOME_LABELS,
  GYEOKGUK_STEP_LABELS,
  JOHU_PRESENCE_LABELS,
  MONTH_BASIS_LABELS,
  MONTH_HALF_LABELS,
  STRENGTH_LEVEL_LABELS,
  YONGSIN_ROLE_LABELS,
} from '@/features/saju/yongsin-labels';
import {
  citationsLabel,
  contributionRows,
  gyeokgukNote,
  percentLabel,
  profileRows,
  roleElement,
  type YongsinReport,
} from '@/features/saju/yongsin-view';
import { FEATURES } from '@/lib/feature-flags';
import { webfontText } from '@/lib/hanja-forms';

import { EvidenceOnly } from './evidence-only';
import { EvidenceList } from './yongsin-evidence';

/** 소제목 */
function SubTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-sm font-semibold">{children}</h3>;
}

/** 표 머리줄 */
function HeadRow({ cells }: { cells: readonly string[] }) {
  return (
    <thead className="text-muted-foreground">
      <tr>
        {cells.map((cell, index) => (
          <th key={`${cell}-${String(index)}`} className="py-1 font-normal">
            {cell}
          </th>
        ))}
      </tr>
    </thead>
  );
}

/** 득령·득지·득세 기여 표 */
function ContributionTable({ strength }: { strength: StrengthAnalysis }) {
  return (
    <table aria-label="강약 기여" className="w-full text-left text-xs">
      <HeadRow cells={['자리', '글자', '힘을 보탠 까닭', '점수']} />
      <tbody>
        {contributionRows(strength).map((row, index) => (
          <tr key={`${row.where}-${String(index)}`} className="border-t">
            <td className="py-1">{row.where}</td>
            <td className="py-1">
              <span className="font-hanja">{row.stem}</span> {row.group}
            </td>
            <td className="py-1">{row.basis}</td>
            <td className="py-1 tabular-nums">{row.score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** 득령·득지·득세 기여 표와 합계 (FR-STR-02) */
function StrengthDetail({ strength }: { strength: StrengthAnalysis }) {
  return (
    <div className="space-y-2">
      <SubTitle>강약 기여 (득령·득지·득세)</SubTitle>
      <ContributionTable strength={strength} />
      <p className="text-xs leading-relaxed text-muted-foreground">
        돕는 힘 {String(strength.support)} · 빼는 힘 {String(strength.opposition)} → 돕는 몫{' '}
        {percentLabel(strength.supportRatio)}, {STRENGTH_LEVEL_LABELS[strength.level]}. 득령 기준:{' '}
        {MONTH_BASIS_LABELS[strength.monthBasis]} ({strength.monthStem}).
      </p>
    </div>
  );
}

/** 억부 역할 다섯 (구신·한신은 전문가 모드에서만) */
function RoleList({ report }: { report: YongsinReport }) {
  const { eokbu } = report.judgment.yongsin;
  if (eokbu.status !== 'decided') return null;
  return (
    <div className="space-y-1">
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
        {YONGSIN_ROLES.map((role) => {
          const element = roleElement(eokbu, role);
          const place = element === undefined ? null : ELEMENT_PLACE_LABELS[report.places[element]];
          return (
            <li key={role}>
              {YONGSIN_ROLE_LABELS[role]} {element === undefined ? '-' : elementLabel(element)}
              {place !== null && <span className="text-xs text-muted-foreground"> ({place})</span>}
            </li>
          );
        })}
      </ul>
      <EvidenceOnly>
        <p className="text-xs text-muted-foreground">
          근거: {webfontText(citationsLabel(report.sources.roles))}
        </p>
      </EvidenceOnly>
    </div>
  );
}

/** 조후 주·보조 천간과 원국 자리, 보름 */
function JohuDetail({ johu }: { johu: JohuYongsin }) {
  const line = (which: 'primary' | 'auxiliary') =>
    johu[which]
      .map(
        (item) =>
          `${item.stem} ${elementLabel(item.element)} (${JOHU_PRESENCE_LABELS[item.presence]})`,
      )
      .join(', ') || '없음';
  return (
    <div className="space-y-1 text-sm">
      <SubTitle>
        조후 용신<EvidenceOnly> (『窮通寶鑑』)</EvidenceOnly>
      </SubTitle>
      <p>주: {line('primary')}</p>
      <p>보조: {line('auxiliary')}</p>
      {johu.half !== null && (
        <p className="text-xs text-muted-foreground">
          이 달은 보름에 따라 용신이 달라 {MONTH_HALF_LABELS[johu.half]} 값을 썼습니다.
        </p>
      )}
    </div>
  );
}

/** 격국의 성패를 정한 규칙 한 줄. 원문 인용은 숨겨 둔다 (T17.1) */
function ruleText({ description, quote }: GyeokgukResult['matchedRules'][number]): string {
  return FEATURES.evidence ? ` ${description} 「${quote}」` : ` ${description}`;
}

/** 격국: 이름·취격 단계·기준·성패 (FR-YS-03, 전문가 모드만) */
function GyeokgukDetail({ result, sources }: { result: GyeokgukResult; sources: string }) {
  return (
    <div className="space-y-1 text-sm">
      <SubTitle>
        격국<EvidenceOnly> (『子平真诠』 계열)</EvidenceOnly>
      </SubTitle>
      <p>
        {GYEOKGUK_LABELS[result.gyeokguk]} · {GYEOKGUK_OUTCOME_LABELS[result.outcome]}
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        취격: 월지의 <span className="font-hanja">{result.stem}</span>,{' '}
        {GYEOKGUK_STEP_LABELS.get(result.step)} 단계 (
        {result.basis === 'saryeong' ? '사령' : '투간'} 기준).
        {webfontText(result.matchedRules.map(ruleText).join(''))}
        <EvidenceOnly>
          {webfontText(gyeokgukNote(result))} 근거: {webfontText(sources)}
        </EvidenceOnly>
      </p>
    </div>
  );
}

/** 프로파일 × 항목 표: 값이 갈리는 줄은 ≠와 굵은 글씨 */
function ComparisonTable({ comparison }: { comparison: YongsinReport['comparison'] }) {
  const titles = comparison.judgments.map((item) => item.title);
  return (
    <table aria-label="학파 프로파일 비교" className="w-full text-left text-xs">
      <HeadRow cells={['항목', ...titles]} />
      <tbody>
        {profileRows(comparison).map((row) => (
          <tr key={row.label} className="border-t" data-differs={row.differs}>
            <td className="whitespace-nowrap py-1 pr-2">
              {row.differs ? `${row.label} ≠` : row.label}
            </td>
            {row.values.map((value, index) => (
              <td
                key={`${titles[index] ?? ''}-${String(index)}`}
                className={row.differs ? 'py-1 font-semibold' : 'py-1'}
              >
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** 학파 프로파일 비교 (FR-YS-06) */
function ProfileTable({ report }: { report: YongsinReport }) {
  return (
    <div className="space-y-2">
      <SubTitle>학파 프로파일 비교</SubTitle>
      <ComparisonTable comparison={report.comparison} />
      <p className="text-xs leading-relaxed text-muted-foreground">
        사령파는 절입 후 {report.timing.elapsedDaysInMonth.toFixed(1)}일로 사령을 정했습니다.
        {!report.hourKnown && ` 시각을 몰라 ${unknownTimeBasis(report.timePeriod)} 기준입니다.`}
      </p>
    </div>
  );
}

/** 전문가 모드: 강약 기여, 억부 역할, 조후, 관계 설명, 격국, 프로파일 비교 */
export function YongsinExpert({ report }: { report: YongsinReport }) {
  const { judgment } = report;
  return (
    <div className="space-y-4">
      <StrengthDetail strength={judgment.strength} />
      <RoleList report={report} />
      <JohuDetail johu={judgment.yongsin.johu} />
      <EvidenceOnly>
        <EvidenceList report={report} />
      </EvidenceOnly>
      <GyeokgukDetail
        result={judgment.gyeokguk}
        sources={citationsLabel(report.sources.gyeokguk)}
      />
      <ProfileTable report={report} />
    </div>
  );
}
