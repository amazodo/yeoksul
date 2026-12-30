import { findPlaceByCode, searchPlaces } from '@yeoksul/engine';
import { useMemo, useState, type ChangeEvent, type KeyboardEvent, type Ref } from 'react';

import { Input } from '@/components/ui/input';
import { PROVINCE_CHOICES } from '@/features/birth-form/place-choices';
import { cn } from '@/lib/utils';

import { FIELD_IDS } from './field-ids';

/** 검색 결과를 몇 곳까지 보여 줄지. 가장 많은 경기도의 시·군·구가 모두 들어간다 (목록 안에서 스크롤) */
const PLACE_RESULT_LIMIT = 60;

/** 목록 한 칸: 보이는 글과 출생지 코드 */
interface PlaceOption {
  readonly text: string;
  readonly code: string;
}

/** 목록에 띄울 것: 찾은 곳, 아직 치지 않았거나 못 찾았으면 시·도 */
interface PlaceOptions {
  readonly kind: 'results' | 'provinces';
  readonly options: readonly PlaceOption[];
}

/** 검색어로 목록에 띄울 것을 정한다 */
function optionsOf(query: string): PlaceOptions {
  const found = searchPlaces(query, PLACE_RESULT_LIMIT);
  if (found.length === 0) return { kind: 'provinces', options: PROVINCE_CHOICES };
  return { kind: 'results', options: found.map(({ code, label }) => ({ text: label, code })) };
}

/** 결과 목록 항목의 id */
function optionId(index: number): string {
  return `${FIELD_IDS.placeList}-${String(index)}`;
}

/** 화살표로 아직 아무것도 가리키지 않은 상태 */
const NO_ACTIVE = -1;

/** 화살표로 한 칸 옮긴 순번 (처음엔 ↓ 첫째·↑ 마지막, 끝에서는 반대쪽으로 돈다) */
function nextActive(index: number, step: number, count: number): number {
  if (count === 0) return NO_ACTIVE;
  if (index < 0) return step > 0 ? 0 : count - 1;
  return (index + step + count) % count;
}

/** 검색어·목록 열림·가리킨 항목 상태와 자판 조작 */
function usePlaceSearch(code: string, onSelect: (code: string) => void) {
  const [query, setQuery] = useState(() => findPlaceByCode(code)?.label ?? '');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(NO_ACTIVE);
  const list = useMemo(() => optionsOf(query), [query]);
  const choose = (option: PlaceOption) => {
    onSelect(option.code);
    setQuery(findPlaceByCode(option.code)?.label ?? option.text);
    setActive(NO_ACTIVE);
    setOpen(false);
  };
  const type = (text: string) => {
    setQuery(text);
    setActive(NO_ACTIVE);
    setOpen(true);
    if (code !== '') onSelect('');
  };
  const move = (step: number) => {
    setOpen(true);
    setActive((index) => nextActive(index, step, list.options.length));
  };
  /** 칸을 누르면 시·도를, 시·도만 골라 두었으면 그 안의 시·군을 펴 보인다 */
  const reveal = () => {
    if ((findPlaceByCode(code)?.district ?? null) === null) setOpen(true);
  };
  return { query, open, active, ...list, choose, type, move, reveal, setOpen };
}

type PlaceSearch = ReturnType<typeof usePlaceSearch>;

/**
 * 위·아래 화살표로 가리키고 Enter로 정하고 Esc로 닫는다 (ARIA combobox).
 * 아무것도 가리키지 않고 Enter를 누르면 맨 위 결과를 고른다. 시·도를 권할 때는 고르지 않고 닫는다.
 */
function handleKeyDown(event: KeyboardEvent<HTMLInputElement>, search: PlaceSearch) {
  const pointed = search.kind === 'results' ? Math.max(search.active, 0) : search.active;
  const option = search.options[pointed];
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    search.move(event.key === 'ArrowDown' ? 1 : -1);
  } else if (event.key === 'Enter' && search.open && option !== undefined) {
    event.preventDefault();
    search.choose(option);
  } else if (event.key === 'Enter' || event.key === 'Escape') {
    search.setOpen(false);
  }
}

/** 목록 한 칸. 누르는 동안 입력 칸의 포커스를 잃지 않게 mousedown을 막는다 */
function PlaceOptionItem({ search, index }: { search: PlaceSearch; index: number }) {
  const option = search.options[index];
  const active = index === search.active;
  if (option === undefined) return null;
  return (
    <li
      id={optionId(index)}
      role="option"
      aria-selected={active}
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      onClick={() => {
        search.choose(option);
      }}
      className={cn(
        'flex min-h-10 touch:min-h-11 cursor-pointer items-center text-sm hover:bg-accent/60',
        search.kind === 'results' ? 'px-3 py-2' : 'justify-center rounded-md',
        active && 'bg-accent',
      )}
    >
      {option.text}
    </li>
  );
}

/** 시·도를 권하는 말. 이름을 쳤는데 못 찾았으면 그것부터 */
function provinceNote(query: string): string {
  return query.trim() === ''
    ? '시·도만 골라도 돼요. 시·군·구를 알면 이름을 적어 주세요.'
    : '찾는 이름이 없어요. 시·도만 골라도 돼요.';
}

/** 펼친 목록: 찾은 곳, 아니면 바로 고르는 시·도 */
function PlacePanel({ search }: { search: PlaceSearch }) {
  const isResults = search.kind === 'results';
  return (
    <div className="absolute inset-x-0 top-full z-20 mt-1 rounded-md border bg-card shadow-md">
      {!isResults && (
        <p role="status" className="px-3 pt-2.5 pb-1 text-xs leading-relaxed text-muted-foreground">
          {provinceNote(search.query)}
        </p>
      )}
      <ul
        id={FIELD_IDS.placeList}
        role="listbox"
        aria-label={isResults ? '출생지 검색 결과' : '시·도'}
        className={cn('max-h-64 overflow-y-auto', isResults ? 'py-1' : 'grid grid-cols-6 p-1.5')}
      >
        {search.options.map(({ code }, index) => (
          <PlaceOptionItem key={code} search={search} index={index} />
        ))}
      </ul>
    </div>
  );
}

/** 출생지 검색 칸 속성 */
interface PlaceComboboxProps {
  /** 고른 출생지 코드 (없으면 빈 문자열) */
  readonly code: string;
  readonly onSelect: (code: string) => void;
  readonly onBlur: () => void;
  readonly inputRef: Ref<HTMLInputElement>;
  readonly invalid: boolean;
  readonly describedBy: string | undefined;
}

/** combobox 입력 칸의 ARIA 속성 */
function comboboxAria(search: PlaceSearch) {
  const hasActive = search.open && search.options[search.active] !== undefined;
  return {
    role: 'combobox',
    'aria-autocomplete': 'list',
    'aria-expanded': search.open,
    'aria-controls': FIELD_IDS.placeList,
    'aria-activedescendant': hasActive ? optionId(search.active) : undefined,
  } as const;
}

/** combobox 입력 칸의 값과 이벤트 (누르기·치기·자판·포커스 잃음) */
function comboboxHandlers(search: PlaceSearch, onBlur: () => void) {
  return {
    value: search.query,
    onClick: search.reveal,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      search.type(event.target.value);
    },
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
      handleKeyDown(event, search);
    },
    onBlur: () => {
      search.setOpen(false);
      onBlur();
    },
  };
}

/**
 * 출생지 검색 칸: 시·군·구 이름을 치거나 시·도를 눌러 고른다 (FR-IN-04, T18.10).
 * 목록은 이 칸을 감싼 relative 상자의 너비로 펼친다
 */
export function PlaceCombobox({
  code,
  onSelect,
  onBlur,
  inputRef,
  invalid,
  describedBy,
}: PlaceComboboxProps) {
  const search = usePlaceSearch(code, onSelect);
  return (
    <>
      <Input
        id={FIELD_IDS.place}
        ref={inputRef}
        {...comboboxAria(search)}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        autoComplete="off"
        placeholder="예: 종로구, 강원"
        {...comboboxHandlers(search, onBlur)}
      />
      {search.open && <PlacePanel search={search} />}
    </>
  );
}
