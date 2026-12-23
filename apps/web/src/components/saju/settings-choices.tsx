/** 고를 수 있는 값 하나 */
export interface SettingChoice<T extends string> {
  readonly value: T;
  readonly label: string;
}

/** 단추 하나: 숨긴 라디오를 감싼 이름표. 고르면 색이 채워진다 (입력 폼의 ChoiceGroup과 같은 모양) */
const CHOICE_CLASS =
  'cursor-pointer rounded-[5px] px-3 py-1 text-sm text-secondary-foreground has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring';

/** 단추 하나 */
function ChoiceOption<T extends string>({
  name,
  choice,
  checked,
  onSelect,
}: {
  name: string;
  choice: SettingChoice<T>;
  checked: boolean;
  onSelect: (value: T) => void;
}) {
  return (
    <label className={CHOICE_CLASS}>
      <input
        type="radio"
        name={name}
        value={choice.value}
        checked={checked}
        onChange={() => {
          onSelect(choice.value);
        }}
        className="sr-only"
      />
      {choice.label}
    </label>
  );
}

/** 라디오 묶음 속성 */
interface SettingChoicesProps<T extends string> {
  /** 라디오 name (묶음마다 다르게) */
  readonly name: string;
  /** 묶음 이름 (화면 읽기용) */
  readonly label: string;
  readonly choices: readonly SettingChoice<T>[];
  readonly value: T;
  readonly onChange: (value: T) => void;
}

/** 스토어 값으로 제어하는 단추 모양 라디오 묶음 (계산 설정, T2.6) */
export function SettingChoices<T extends string>({
  name,
  label,
  choices,
  value,
  onChange,
}: SettingChoicesProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="inline-flex flex-wrap rounded-md border bg-secondary p-0.5"
    >
      {choices.map((choice) => (
        <ChoiceOption
          key={choice.value}
          name={name}
          choice={choice}
          checked={choice.value === value}
          onSelect={onChange}
        />
      ))}
    </div>
  );
}
