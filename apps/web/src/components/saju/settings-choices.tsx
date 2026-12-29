import { cn } from '@/lib/utils';

/** 고를 수 있는 값 하나 */
export interface SettingChoice<T extends string> {
  readonly value: T;
  readonly label: string;
}

/** 단추 하나: 숨긴 라디오를 감싼 이름표. 고르면 색이 채워진다 (입력 폼의 ChoiceGroup과 같은 모양) */
const CHOICE_CLASS =
  'flex cursor-pointer items-center justify-center rounded-[5px] px-3 py-1 text-sm touch:min-h-11 text-secondary-foreground has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring';

/** 단추 하나 */
function ChoiceOption<T extends string>({
  name,
  choice,
  checked,
  fill,
  onSelect,
}: {
  name: string;
  choice: SettingChoice<T>;
  checked: boolean;
  fill: boolean;
  onSelect: (value: T) => void;
}) {
  return (
    <label className={cn(CHOICE_CLASS, fill && 'flex-1 px-1.5 text-center whitespace-nowrap')}>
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
  /** 놓인 자리의 너비를 고르게 나눠 채운다. 단추가 많아 좁은 화면에서 줄이 바뀔 때 쓴다 */
  readonly fill?: boolean;
}

/** 스토어 값으로 제어하는 단추 모양 라디오 묶음 (계산 설정, T2.6) */
export function SettingChoices<T extends string>({
  name,
  label,
  choices,
  value,
  onChange,
  fill = false,
}: SettingChoicesProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        'flex-wrap rounded-md border bg-secondary p-0.5',
        fill ? 'flex' : 'inline-flex',
      )}
    >
      {choices.map((choice) => (
        <ChoiceOption
          key={choice.value}
          name={name}
          choice={choice}
          checked={choice.value === value}
          fill={fill}
          onSelect={onChange}
        />
      ))}
    </div>
  );
}
