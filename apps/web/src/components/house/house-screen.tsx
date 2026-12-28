'use client';

import { useState } from 'react';

import { BookSpread } from '@/components/layout/book-spread';
import { BandStage, ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { BackToForm } from '@/components/saju/no-input';
import { useKoreaToday } from '@/features/daypick/use-korea-today';
import {
  EMPTY_HOUSE_FORM,
  HOUSE_CAUTION,
  personFrom,
  type HouseForm,
} from '@/features/house/house-view';
import { HOUSE_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { DirectionPlate } from './direction-plate';
import { AreaQuestionList, PersonQuestion, PlaceQuestions } from './house-questions';
import { HouseReadingView } from './house-reading';

/** 처음 상태: 사주를 본 사람이면 태어난 해와 성별을 채워 둔다 */
function initialForm(): HouseForm {
  const { entry, calculation } = useBirthInputStore.getState();
  if (entry === null || calculation?.outcome.ok !== true) return EMPTY_HOUSE_FORM;
  return {
    ...EMPTY_HOUSE_FORM,
    person: personFrom(calculation.outcome.result, entry.input.sex),
  };
}

/** 방위판 옆에서 묻는 것: 다섯 자리의 방향과 함께 볼 사람 */
function DirectionQuestions(props: { form: HouseForm; onChange: (form: HouseForm) => void }) {
  const { form, onChange } = props;
  const today = useKoreaToday();
  return (
    <div className="space-y-6">
      <PlaceQuestions form={form} onChange={onChange} />
      {today !== null && (
        <PersonQuestion
          person={form.person}
          thisYear={today.year}
          onChange={(person) => {
            onChange({ ...form, person });
          }}
        />
      )}
    </div>
  );
}

/** 집 살펴보기 화면 (T15.3, T15.5에서 방향과 종합 풀이를 더함, FR-HS-01~09) */
export function HouseScreen() {
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  const mode = useViewModeStore((state) => state.mode);
  const [form, setForm] = useState<HouseForm>(initialForm);
  return (
    <>
      <ScreenBand title={<ScreenHeading>{HOUSE_TITLE}</ScreenHeading>}>
        <p>{HOUSE_CAUTION}</p>
      </ScreenBand>
      <BandStage>
        <BookSpread
          left={<DirectionPlate form={form} />}
          right={<DirectionQuestions form={form} onChange={setForm} />}
        />
      </BandStage>
      <ScreenBody>
        <AreaQuestionList form={form} onChange={setForm} />
        <HouseReadingView form={form} mode={mode} />
        {hasEntry ? <BackToResult /> : <BackToForm label="첫 화면으로" />}
      </ScreenBody>
    </>
  );
}
