'use client';

import type {
  BirthInput,
  CalculationOutcome,
  CalculationResult,
  GunghapComparison,
} from '@yeoksul/engine';
import { useState, type ReactNode } from 'react';

import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { AppliedSettingsLine } from '@/components/saju/applied-settings-line';
import { EvidenceOnly } from '@/components/saju/evidence-only';
import { BackToForm, NoInput } from '@/components/saju/no-input';
import { Button } from '@/components/ui/button';
import { birthDateErrorMessage } from '@/features/birth-form/date-messages';
import {
  comparisonOf,
  GUNGHAP_CAUTION,
  gunghapLineOf,
  gunghapReadingOf,
} from '@/features/gunghap/gunghap-view';
import { GUNGHAP_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { usePartnerStore } from '@/stores/partner-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { ComparedLetters, GunghapReadingSections } from './gunghap-reading';
import { GunghapShare } from './gunghap-share';
import { NeededElements, PartyCharts } from './party-charts';
import { PartnerForm } from './partner-form';
import { SpousePlaces } from './spouse-places';

/** 계산을 마친 한 사람 */
interface Person {
  readonly input: BirthInput;
  readonly result: CalculationResult;
}

/** 무엇을 견줬는지 (접어 둠). 셈법이라 근거와 함께 숨겨 둔다 (T17.1) */
function MethodNote() {
  return (
    <details className="text-sm leading-relaxed">
      <summary className="cursor-pointer text-muted-foreground">무엇을 견줬나요</summary>
      <div className="space-y-2 pt-2">
        <ol className="list-decimal space-y-1 pl-5">
          <li>상대에게 많은 오행이 내게 필요한 기운인지</li>
          <li>두 사람의 배우자 자리(일지)가 서로 끌어당기는지, 부딪치는지</li>
          <li>두 사람을 나타내는 글자(일간)가 서로 끌어당기는지, 부딪치는지</li>
          <li>내 사주에 없는 오행을 상대가 가졌는지</li>
        </ol>
        <p>점수는 매기지 않아요. 띠만으로 보는 궁합도 넣지 않았어요.</p>
      </div>
    </details>
  );
}

/** 두 사람 사이를 부르는 한 줄 (T18.7) */
function GunghapTitle({ headline }: { headline: string }) {
  return (
    <div className="space-y-2 md:space-y-4">
      <ScreenHeading>{GUNGHAP_TITLE}</ScreenHeading>
      <p
        className="text-xl leading-snug font-semibold break-keep text-pretty md:text-3xl"
        data-gunghap-line
      >
        {headline}
      </p>
    </div>
  );
}

/** 풀이 칸으로 바로 가는 링크 (T18.7) */
function ReadingLinks({ comparison }: { comparison: GunghapComparison }) {
  const { sections } = gunghapReadingOf(comparison, 'easy');
  return (
    <ul className="flex flex-wrap gap-x-5" aria-label="풀이 바로가기">
      {sections.map((section) => (
        <li key={section.kind}>
          <a
            href={`#gunghap-${section.kind}-title`}
            className="inline-block py-2 text-base text-band-foreground underline underline-offset-4"
          >
            {section.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** 화면 머리: 제목, 두 사람 사이를 부르는 한 줄과 해 볼 일, 풀이로 가는 링크 (T18.7) */
function GunghapBand(props: { comparison: GunghapComparison; children: ReactNode }) {
  const { headline, tip } = gunghapLineOf(props.comparison);
  return (
    <ScreenBand title={<GunghapTitle headline={headline} />}>
      <p className="text-base text-band-foreground">{tip}</p>
      <ReadingLinks comparison={props.comparison} />
      {props.children}
    </ScreenBand>
  );
}

/** 두 사람의 궁합 결과 (FR-GH-01~08) */
function GunghapResult(props: { mine: Person; partner: Person; actions: ReactNode }) {
  const { mine, partner, actions } = props;
  const mode = useViewModeStore((state) => state.mode);
  const inputs = { mine: mine.input, partner: partner.input };
  const results = { mine: mine.result, partner: partner.result };
  // 순수 계산이라 렌더 중에 해도 된다 (결과 화면과 같다)
  const comparison = comparisonOf(results);
  return (
    <>
      <GunghapBand comparison={comparison}>
        <p>{GUNGHAP_CAUTION}</p>
        <AppliedSettingsLine options={mine.result.options} mode={mode} />
      </GunghapBand>
      <PartyCharts inputs={inputs} results={results} mode={mode} />
      <ScreenBody>
        <NeededElements results={results} mode={mode} />
        <GunghapReadingSections comparison={comparison} mode={mode} />
        {mode === 'expert' && <ComparedLetters results={results} comparison={comparison} />}
        <SpousePlaces inputs={inputs} results={results} mode={mode} />
        <EvidenceOnly>
          <MethodNote />
        </EvidenceOnly>
        <GunghapShare inputs={inputs} results={results} mode={mode} />
        {actions}
      </ScreenBody>
    </>
  );
}

/** 계산하지 못한 까닭 (두 사람 모두 계산했으면 null) */
function failureText(mine: CalculationOutcome, partner: CalculationOutcome): string | null {
  if (!mine.ok) return `내 사주를 계산하지 못했어요. ${birthDateErrorMessage(mine.error)}`;
  if (!partner.ok) return `상대 사주를 계산하지 못했어요. ${birthDateErrorMessage(partner.error)}`;
  return null;
}

/** 두 계산 결과 → 궁합 결과, 또는 계산하지 못한 까닭 */
function GunghapBody(props: {
  inputs: Readonly<Record<'mine' | 'partner', BirthInput>>;
  outcomes: Readonly<Record<'mine' | 'partner', CalculationOutcome>>;
  /** 맨 아래의 단추 */
  actions: ReactNode;
}) {
  const { inputs, outcomes, actions } = props;
  const { mine, partner } = outcomes;
  if (mine.ok && partner.ok) {
    return (
      <GunghapResult
        mine={{ input: inputs.mine, result: mine.result }}
        partner={{ input: inputs.partner, result: partner.result }}
        actions={actions}
      />
    );
  }
  return (
    <>
      <ScreenBand title={<ScreenHeading>{GUNGHAP_TITLE}</ScreenHeading>} />
      <ScreenBody>
        <p className="text-destructive">{failureText(mine, partner)}</p>
        <BackToForm label="내 입력 고치기" />
        {actions}
      </ScreenBody>
    </>
  );
}

/** 결과 아래 단추: 상대 입력 고치기, 내 사주로 돌아가기 */
function ResultActions({ onEdit }: { onEdit: () => void }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Button type="button" variant="outline" onClick={onEdit}>
        상대 입력 고치기
      </Button>
      <BackToResult />
    </div>
  );
}

/**
 * 궁합 화면 (T10.5, FR-GH-01): 상대 입력 → 결과. 내 사주는 결과 화면에서 이미 계산해 둔 것을 쓴다.
 * 내 입력이 없으면(새로 고침·바로 열기) 첫 화면으로 안내한다
 */
export function GunghapScreen() {
  const mine = useBirthInputStore();
  const partner = usePartnerStore();
  const [editing, setEditing] = useState(false);
  const stopEditing = () => {
    setEditing(false);
  };
  if (mine.entry === null || mine.calculation === null) return <NoInput />;
  if (partner.entry === null || partner.calculation === null) {
    return <PartnerForm onDone={stopEditing} />;
  }
  if (editing) return <PartnerForm onDone={stopEditing} onCancel={stopEditing} />;
  return (
    <GunghapBody
      inputs={{ mine: mine.entry.input, partner: partner.entry.input }}
      outcomes={{ mine: mine.calculation.outcome, partner: partner.calculation.outcome }}
      actions={
        <ResultActions
          onEdit={() => {
            setEditing(true);
          }}
        />
      }
    />
  );
}
