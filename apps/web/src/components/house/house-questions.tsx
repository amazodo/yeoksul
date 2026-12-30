'use client';

import { SEXES } from '@yeoksul/engine';
import { HOUSE_AREAS, HOUSE_DIRECTIONS, type HouseArea } from '@yeoksul/knowledge';

import { PAGE_TITLE_CLASS, ScreenSection } from '@/components/layout/screen-section';
import { NativeSelect } from '@/components/birth-form/native-select';
import { SettingChoices } from '@/components/saju/settings-choices';
import { Label } from '@/components/ui/label';
import {
  AREA_LABELS,
  AREA_QUESTIONS,
  DIRECTION_LABELS,
  NONE,
  PLACE_QUESTIONS,
  type HouseAnswer,
} from '@/features/house/house-questions';
import {
  MEASURE_NOTE,
  withPlace,
  type HouseForm,
  type HousePerson,
} from '@/features/house/house-view';

interface QuestionProps {
  form: HouseForm;
  onChange: (form: HouseForm) => void;
}

/** 이름표와 고르기 상자 한 줄 */
export function SelectRow(props: { id: string; label: string } & React.ComponentProps<'select'>) {
  const { id, label, ...select } = props;
  return (
    <div className="grid grid-cols-[1fr_8rem] items-center gap-2">
      <Label htmlFor={id}>{label}</Label>
      <NativeSelect id={id} {...select} />
    </div>
  );
}

/** 자리 하나의 방향 고르기 */
function PlaceSelect(props: QuestionProps & (typeof PLACE_QUESTIONS)[number]) {
  const { id, label, form, onChange } = props;
  return (
    <SelectRow
      id={`house-${id}`}
      label={label}
      value={form.places[id] ?? ''}
      onChange={(event) => {
        const direction = HOUSE_DIRECTIONS.find((item) => item === event.target.value);
        onChange({ ...form, places: withPlace(form.places, id, direction) });
      }}
    >
      <option value="">몰라요</option>
      {HOUSE_DIRECTIONS.map((direction) => (
        <option key={direction} value={direction}>
          {DIRECTION_LABELS[direction]}
        </option>
      ))}
    </SelectRow>
  );
}

/** 방향을 묻는 다섯 자리 (FR-HS-06) */
export function PlaceQuestions(props: QuestionProps) {
  return (
    <section aria-labelledby="house-places-title" className="space-y-3">
      <h2 id="house-places-title" className={PAGE_TITLE_CLASS}>
        집의 방향
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">{MEASURE_NOTE}</p>
      {PLACE_QUESTIONS.map((question) => (
        <PlaceSelect key={question.id} {...question} {...props} />
      ))}
    </section>
  );
}

/** 고를 수 있는 태어난 해의 수 */
const YEAR_COUNT = 100;
const SEX_LABELS = { male: '남', female: '여' } as const;

interface PersonProps {
  person: HousePerson | null;
  onChange: (person: HousePerson | null) => void;
}

/** 태어난 해 고르기 */
function YearSelect({ person, thisYear, onChange }: PersonProps & { thisYear: number }) {
  return (
    <SelectRow
      id="house-year"
      label="태어난 해"
      value={person === null ? '' : String(person.year)}
      onChange={(event) => {
        const year = Number(event.target.value);
        onChange(year === 0 ? null : { year, sex: person?.sex ?? 'female' });
      }}
    >
      <option value="">안 볼래요</option>
      {Array.from({ length: YEAR_COUNT }, (_, index) => thisYear - index).map((year) => (
        <option key={year} value={year}>
          {year}년
        </option>
      ))}
    </SelectRow>
  );
}

/** 함께 볼 사람: 태어난 해와 성별 (FR-HS-07) */
export function PersonQuestion(props: PersonProps & { thisYear: number }) {
  const { person, onChange } = props;
  return (
    <section aria-labelledby="house-person-title" className="space-y-3 border-t pt-5">
      <h2 id="house-person-title" className={PAGE_TITLE_CLASS}>
        함께 볼 사람
      </h2>
      <YearSelect {...props} />
      {person !== null && (
        <SettingChoices
          name="house-sex"
          label="성별"
          choices={SEXES.map((value) => ({ value, label: SEX_LABELS[value] }))}
          value={person.sex}
          onChange={(sex) => {
            onChange({ ...person, sex });
          }}
        />
      )}
      <p className="text-xs leading-relaxed text-muted-foreground">
        1월부터 입춘(2월 4일쯤) 전에 태어났으면 앞 해를 골라 주세요.
      </p>
    </section>
  );
}

/** 공간 하나의 물음 (접어 둠). 답한 수를 이름 옆에 적는다 */
function AreaQuestions({ area, form, onChange }: QuestionProps & { area: HouseArea }) {
  const questions = AREA_QUESTIONS[area];
  const count = questions.filter(({ id }) => (form.answers[id] ?? NONE) !== NONE).length;
  return (
    <details className="border-b py-4" data-house-area={area}>
      <summary className="cursor-pointer text-lg font-semibold">
        {AREA_LABELS[area]}{' '}
        <span className="text-sm font-normal text-muted-foreground">
          {questions.length}가지 가운데 {count}가지 답함
        </span>
      </summary>
      <div className="space-y-4 pt-3">
        {questions.map(({ id, text, choices }) => (
          <div key={id} className="space-y-1.5" data-house-question={id}>
            <p className="text-sm font-semibold">{text}</p>
            <SettingChoices<HouseAnswer>
              name={`house-${id}`}
              label={text}
              choices={[...choices, { value: NONE, label: '몰라요' }]}
              value={form.answers[id] ?? NONE}
              onChange={(answer) => {
                onChange({ ...form, answers: { ...form.answers, [id]: answer } });
              }}
            />
          </div>
        ))}
      </div>
    </details>
  );
}

/** 공간마다의 물음 (FR-HS-01) */
export function AreaQuestionList(props: QuestionProps) {
  return (
    <ScreenSection
      titleId="house-areas-title"
      title="공간마다 살펴보기"
      note="아는 것만 펴서 골라 주세요. 고를수록 풀이가 자세해져요."
      wide
    >
      <div className="grid items-start gap-x-12 border-t md:grid-cols-2">
        {HOUSE_AREAS.map((area) => (
          <AreaQuestions key={area} area={area} {...props} />
        ))}
      </div>
    </ScreenSection>
  );
}
