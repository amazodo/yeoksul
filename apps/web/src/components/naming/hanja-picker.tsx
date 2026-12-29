import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { NativeSelect } from '@/components/birth-form/native-select';
import { Label } from '@/components/ui/label';
import {
  hanjaLabel,
  hanjaOptionsOf,
  type HanjaChoice,
  type HanjaOption,
} from '@/features/naming/name-letters';

/** 한 묶음의 한자 */
function OptionGroup({ label, options }: { label: string; options: readonly HanjaOption[] }) {
  if (options.length === 0) return null;
  return (
    <optgroup label={label}>
      {options.map((option) => (
        <option key={option.hanja} value={option.hanja}>
          {hanjaLabel(option)}
        </option>
      ))}
    </optgroup>
  );
}

/** 글자 하나의 한자 고르기 */
function LetterSelect(props: {
  id: string;
  reading: string;
  value: string;
  onChange: (hanja: string) => void;
}) {
  const { id, reading, value, onChange } = props;
  const { common, others } = hanjaOptionsOf(reading);
  return (
    <div className="space-y-1">
      <Label htmlFor={id}>{reading}</Label>
      <NativeSelect
        id={id}
        value={value}
        data-hanja-select={reading}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      >
        <option value="">고르지 않음</option>
        <OptionGroup label="많이 쓰는 글자" options={common} />
        <OptionGroup label="그 밖의 글자" options={others} />
      </NativeSelect>
    </div>
  );
}

/** 글자마다 한자를 고른다 (FR-NM-08). 고르지 않아도 소리만으로 볼 수 있다 */
export function HanjaPicker(props: {
  name: string;
  choice: HanjaChoice;
  onChange: (choice: HanjaChoice) => void;
}) {
  const { name, choice, onChange } = props;
  return (
    <section aria-labelledby="name-hanja-title" className="space-y-3" data-hanja-picker>
      <h2 id="name-hanja-title" className={PAGE_TITLE_CLASS}>
        한자 (있으면)
      </h2>
      <p className="text-sm text-muted-foreground">
        목록의 글자는 모두 출생신고에 쓸 수 있는 인명용 한자예요.
      </p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from(name, (reading, index) => (
          <LetterSelect
            // 같은 글자가 두 번 나올 수 있어 자리로 구분한다
            key={`${String(index)}-${reading}`}
            id={`name-hanja-${String(index)}`}
            reading={reading}
            value={choice[index] ?? ''}
            onChange={(hanja) => {
              onChange(choice.map((item, at) => (at === index ? hanja : item)));
            }}
          />
        ))}
      </div>
    </section>
  );
}
