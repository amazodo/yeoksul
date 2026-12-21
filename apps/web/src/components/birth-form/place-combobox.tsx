import { findPlaceByCode, searchPlaces, type PlaceEntry } from '@yeoksul/engine';
import { useMemo, useState, type ChangeEvent, type KeyboardEvent, type Ref } from 'react';

import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

import { FIELD_IDS } from './field-ids';

/** 검색 결과를 몇 곳까지 보여 줄지 (360px 화면에서 자판 위에 들어가는 정도) */
const PLACE_RESULT_LIMIT = 8;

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
  const results = useMemo(() => searchPlaces(query, PLACE_RESULT_LIMIT), [query]);
  const choose = (place: PlaceEntry) => {
    onSelect(place.code);
    setQuery(place.label);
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
    setActive((index) => nextActive(index, step, results.length));
  };
  return { query, open, active, results, choose, type, move, setOpen };
}

type PlaceSearch = ReturnType<typeof usePlaceSearch>;

/**
 * 위·아래 화살표로 가리키고 Enter로 정하고 Esc로 닫는다 (ARIA combobox).
 * 아무것도 가리키지 않고 Enter를 누르면 맨 위 결과를 고른다.
 */
function handleKeyDown(event: KeyboardEvent<HTMLInputElement>, search: PlaceSearch) {
  const place = search.results[Math.max(search.active, 0)];
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    search.move(event.key === 'ArrowDown' ? 1 : -1);
  } else if (event.key === 'Enter' && search.open && place !== undefined) {
    event.preventDefault();
    search.choose(place);
  } else if (event.key === 'Escape') {
    search.setOpen(false);
  }
}

/** 결과 한 줄. 누르는 동안 입력 칸의 포커스를 잃지 않게 mousedown을 막는다 */
function PlaceOption({
  search,
  place,
  index,
}: {
  search: PlaceSearch;
  place: PlaceEntry;
  index: number;
}) {
  const active = index === search.active;
  return (
    <li
      id={optionId(index)}
      role="option"
      aria-selected={active}
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      onClick={() => {
        search.choose(place);
      }}
      className={cn('cursor-pointer px-3 py-2 text-sm', active && 'bg-accent')}
    >
      {place.label}
    </li>
  );
}

/** 검색 결과 목록 */
function PlaceOptionList({ search }: { search: PlaceSearch }) {
  return (
    <ul
      id={FIELD_IDS.placeList}
      role="listbox"
      aria-label="출생지 검색 결과"
      className="absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-md border bg-card py-1 shadow-md"
    >
      {search.results.length === 0 && (
        <li
          role="option"
          aria-selected={false}
          aria-disabled
          className="px-3 py-2 text-sm text-muted-foreground"
        >
          검색 결과가 없습니다. 시·군·구 이름으로 찾아 보세요.
        </li>
      )}
      {search.results.map((place, index) => (
        <PlaceOption key={place.code} search={search} place={place} index={index} />
      ))}
    </ul>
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
function comboboxAria(search: PlaceSearch, expanded: boolean) {
  const hasActive = expanded && search.results[search.active] !== undefined;
  return {
    role: 'combobox',
    'aria-autocomplete': 'list',
    'aria-expanded': expanded,
    'aria-controls': FIELD_IDS.placeList,
    'aria-activedescendant': hasActive ? optionId(search.active) : undefined,
  } as const;
}

/** combobox 입력 칸의 값과 이벤트 (치기·자판·포커스 잃음) */
function comboboxHandlers(search: PlaceSearch, onBlur: () => void) {
  return {
    value: search.query,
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

/** 출생지 검색 칸: 시·군·구 이름을 치면 목록에서 고른다 (FR-IN-04) */
export function PlaceCombobox({
  code,
  onSelect,
  onBlur,
  inputRef,
  invalid,
  describedBy,
}: PlaceComboboxProps) {
  const search = usePlaceSearch(code, onSelect);
  const expanded = search.open && search.query.trim() !== '';
  return (
    <div className="relative">
      <Input
        id={FIELD_IDS.place}
        ref={inputRef}
        {...comboboxAria(search, expanded)}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        autoComplete="off"
        placeholder="예: 종로구, 수원시, 제주"
        {...comboboxHandlers(search, onBlur)}
      />
      {expanded && <PlaceOptionList search={search} />}
    </div>
  );
}
