'use client';

import { useState } from 'react';

import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { BackToForm } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import {
  HOUSE_CAUTION,
  HOUSE_QUESTIONS,
  type HouseAnswer,
  type HouseAnswers,
} from '@/features/house/house-view';
import { HOUSE_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { HouseReadingView } from './house-reading';

/** 물음 다섯 (FR-HS-01) */
function Questions(props: {
  answers: HouseAnswers;
  onAnswer: (id: string, answer: HouseAnswer) => void;
}) {
  return (
    <div className="space-y-4">
      {HOUSE_QUESTIONS.map(({ id, text, choices }) => (
        <div key={id} className="space-y-1.5" data-house-question={id}>
          <p className="text-sm font-semibold">{text}</p>
          <SettingChoices
            name={`house-${id}`}
            label={text}
            choices={choices}
            value={props.answers[id] ?? 'none'}
            onChange={(answer) => {
              props.onAnswer(id, answer);
            }}
          />
        </div>
      ))}
    </div>
  );
}

/** 넣지 않은 것과 그 까닭 (FR-HS-04, 접어 둠) */
function OmittedNote() {
  return (
    <details className="text-sm leading-relaxed">
      <summary className="cursor-pointer text-muted-foreground">방향은 왜 묻지 않나요</summary>
      <div className="space-y-2 pt-2">
        <p>
          태어난 해로 좋은 방향을 정하는 팔택은 널리 쓰이지만, 믿을 만한 옛 근거를 찾지 못했어요. 이
          책도 팔택이 옛 경전에 어긋난다고 했어요.
        </p>
        <p>
          이 책이 방향을 보는 법은 이사 온 방향으로 정하는데, 읽은 글에 잘못 옮긴 곳이 많아서 넣지
          않았어요.
        </p>
        <p>
          찬 점 가운데 집짐승이 많다는 것과 물길이 동남쪽으로 흐른다는 것은 묻지 않아요. 이 책은 빈
          점과 찬 점으로 살림이 어떻게 될지도 말하는데, 그 말은 옮기지 않았어요.
        </p>
      </div>
    </details>
  );
}

/** 집 살펴보기 화면 (T15.3, FR-HS-01~05). 생년월일을 쓰지 않아 첫 화면에서도 바로 온다 */
export function HouseScreen() {
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  const mode = useViewModeStore((state) => state.mode);
  const [answers, setAnswers] = useState<HouseAnswers>({});
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <ScreenHeading>{HOUSE_TITLE}</ScreenHeading>
        <p className="text-sm leading-relaxed">{HOUSE_CAUTION}</p>
        <p className="text-xs text-muted-foreground">
          고른 답은 이 기기에서만 쓰고 저장하지 않아요.
        </p>
      </header>
      <Questions
        answers={answers}
        onAnswer={(id, answer) => {
          setAnswers((current) => ({ ...current, [id]: answer }));
        }}
      />
      <HouseReadingView answers={answers} mode={mode} />
      <OmittedNote />
      {hasEntry ? <BackToResult /> : <BackToForm label="첫 화면으로" />}
    </div>
  );
}
