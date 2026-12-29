import { useState } from 'react';
import { useWatch } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import type { BirthFormValues } from '@/features/birth-form/form-values';
import type { BirthFormResult } from '@/features/birth-form/schema';
import { useRememberedEntryStore } from '@/stores/remembered-entry-store';

/** 화면이 보는 상태 */
interface RememberView {
  /** 저장이 막힌 브라우저인지 */
  readonly blocked: boolean;
  readonly wanted: boolean;
  readonly remembered: boolean;
  /** 기억한 사주와 지금 칸의 내용이 다른지 */
  readonly differs: boolean;
  readonly replacing: boolean;
}

/** 지금 상태의 안내. 처음(꺼짐)에는 말하지 않는다 */
function noteOf({ blocked, wanted, remembered, differs, replacing }: RememberView): string {
  if (blocked) return '이 브라우저에서는 기억할 수 없어요. 비공개 창이거나 저장이 막혀 있어요.';
  if (remembered && differs) {
    return replacing
      ? '사주 보기를 누르면 바꿔 기억해요.'
      : '먼저 기억한 사주는 그대로 두고, 이 사주는 한 번만 봐요.';
  }
  if (remembered) return '기억하고 있어요. 다음에 열면 입력 칸이 채워져 있어요.';
  return wanted ? '사주 보기를 누르면 기억해요. 여럿이 쓰는 기기에서는 켜지 마세요.' : '';
}

/** 기억한 값과 지금 칸의 값이 다른지 */
function differsFrom(kept: BirthFormValues | null, values: Partial<BirthFormValues>): boolean {
  if (kept === null) return false;
  return Object.entries(kept).some(
    ([key, value]) => values[key as keyof BirthFormValues] !== value,
  );
}

/** 기억하기 칸 속성 */
export interface RememberFieldProps {
  /** 이미 본 사주이고 폼을 고치지 않았으면 그 입력. 켜는 순간 바로 기억한다 */
  readonly unchanged: BirthFormResult | null;
  /** 켜고 끌 때: 남아 있던 것을 지웠으면 true, 다시 켰으면 false */
  readonly onForgotten: (forgotten: boolean) => void;
  /** '기억한 내용 지우기'를 눌렀을 때 */
  readonly onClear: () => void;
}

/** 켜고 끄는 동작과 화면이 보는 상태 */
function useRemember({ unchanged, onForgotten }: RememberFieldProps) {
  const store = useRememberedEntryStore();
  const { wanted, remembered, replacing, keptValues, setWanted, setReplacing, keep } = store;
  const [blocked, setBlocked] = useState(false);
  const differs = differsFrom(keptValues, useWatch<BirthFormValues>());
  const toggle = (next: boolean) => {
    onForgotten(!next && remembered);
    const usable = setWanted(next);
    setBlocked(!usable);
    if (usable && next && unchanged !== null) keep(unchanged);
  };
  const view: RememberView = { blocked, wanted, remembered, differs, replacing };
  return { view, toggle, setReplacing };
}

/** 이름이 붙은 체크 */
function CheckLine(props: { label: string; checked: boolean; onChange: (next: boolean) => void }) {
  return (
    <label className="tap-area flex items-center gap-2 py-1 text-sm font-medium">
      <input
        type="checkbox"
        className="size-4 accent-primary"
        checked={props.checked}
        onChange={(event) => {
          props.onChange(event.target.checked);
        }}
      />
      {props.label}
    </label>
  );
}

/**
 * '이 기기에 기억하기' 체크와 '지우기' (FR-IN-08). 폼이 한 화면에 들어가게 사주 보기 단추 아래에 둔다.
 * 기억한 사주와 다른 사주를 넣으면 바꿔 기억할지 고르게 한다
 */
export function RememberField(props: RememberFieldProps) {
  const { view, toggle, setReplacing } = useRemember(props);
  return (
    <div className="space-y-1">
      <div className="flex min-h-8 items-center justify-between gap-2">
        <CheckLine label="이 기기에 기억하기" checked={view.wanted} onChange={toggle} />
        {view.remembered && (
          <Button type="button" variant="outline" size="sm" onClick={props.onClear}>
            기억한 내용 지우기
          </Button>
        )}
      </div>
      {view.differs && (
        <CheckLine
          label="지금 넣은 사주로 바꿔 기억하기"
          checked={view.replacing}
          onChange={setReplacing}
        />
      )}
      <p role="status" className="text-sm leading-relaxed break-keep text-muted-foreground">
        {noteOf(view)}
      </p>
    </div>
  );
}
