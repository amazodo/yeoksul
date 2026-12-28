'use client';

import type { BirthInput, CalculationResult, CalculationOutcome } from '@yeoksul/engine';
import Link from 'next/link';
import { useState } from 'react';

import { AppliedSettingsLine } from '@/components/saju/applied-settings-line';
import { BackToForm, NoInput } from '@/components/saju/no-input';
import { Button } from '@/components/ui/button';
import { birthDateErrorMessage } from '@/features/birth-form/date-messages';
import { comparisonOf, GUNGHAP_CAUTION } from '@/features/gunghap/gunghap-view';
import { GUNGHAP_TITLE, RESULT_PATH } from '@/features/navigation/paths';
import { openResultOnClick } from '@/features/navigation/screens';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { usePartnerStore } from '@/stores/partner-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { ComparedLetters, GunghapReadingSections } from './gunghap-reading';
import { GunghapShare } from './gunghap-share';
import { NeededElements, PartyCharts } from './party-charts';
import { PartnerForm } from './partner-form';
import { ScreenHeading } from './screen-heading';
import { SpousePlaces } from './spouse-places';

/** 계산을 마친 한 사람 */
interface Person {
  readonly input: BirthInput;
  readonly result: CalculationResult;
}

/** 내 사주 결과 화면으로 돌아가는 단추 */
function BackToResult() {
  return (
    <Button asChild variant="outline" className="w-full sm:w-auto">
      <Link href={RESULT_PATH} prefetch={false} onClick={openResultOnClick}>
        내 사주로 돌아가기
      </Link>
    </Button>
  );
}

/** 무엇을 견줬는지 (접어 둠) */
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

/** 두 사람의 궁합 결과 (FR-GH-01~08) */
function GunghapResult({ mine, partner }: { mine: Person; partner: Person }) {
  const mode = useViewModeStore((state) => state.mode);
  const inputs = { mine: mine.input, partner: partner.input };
  const results = { mine: mine.result, partner: partner.result };
  // 순수 계산이라 렌더 중에 해도 된다 (결과 화면과 같다)
  const comparison = comparisonOf(results);
  return (
    <>
      <header className="space-y-2">
        <ScreenHeading>{GUNGHAP_TITLE}</ScreenHeading>
        <p className="text-sm leading-relaxed">{GUNGHAP_CAUTION}</p>
        <AppliedSettingsLine options={mine.result.options} mode={mode} />
      </header>
      <PartyCharts inputs={inputs} results={results} mode={mode} />
      <NeededElements results={results} />
      <GunghapReadingSections comparison={comparison} mode={mode} />
      {mode === 'expert' && <ComparedLetters results={results} comparison={comparison} />}
      <SpousePlaces inputs={inputs} results={results} mode={mode} />
      <MethodNote />
      <GunghapShare inputs={inputs} results={results} />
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
}) {
  const { inputs, outcomes } = props;
  const { mine, partner } = outcomes;
  if (mine.ok && partner.ok) {
    return (
      <GunghapResult
        mine={{ input: inputs.mine, result: mine.result }}
        partner={{ input: inputs.partner, result: partner.result }}
      />
    );
  }
  return (
    <>
      <ScreenHeading>{GUNGHAP_TITLE}</ScreenHeading>
      <p className="text-sm text-destructive">{failureText(mine, partner)}</p>
      <BackToForm label="내 입력 고치기" />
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

/** 상대를 처음 넣는 화면 */
function FirstPartner({ onDone }: { onDone: () => void }) {
  return (
    <div className="space-y-4">
      <PartnerForm onDone={onDone} />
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
    return <FirstPartner onDone={stopEditing} />;
  }
  if (editing) return <PartnerForm onDone={stopEditing} onCancel={stopEditing} />;
  return (
    <div className="space-y-6">
      <GunghapBody
        inputs={{ mine: mine.entry.input, partner: partner.entry.input }}
        outcomes={{ mine: mine.calculation.outcome, partner: partner.calculation.outcome }}
      />
      <ResultActions
        onEdit={() => {
          setEditing(true);
        }}
      />
    </div>
  );
}
