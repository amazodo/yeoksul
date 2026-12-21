'use client';

import { calculateSaju, type BirthInput, type FourPillars } from '@yeoksul/engine';
import Link from 'next/link';
import { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import { birthDateErrorMessage } from '@/features/birth-form/date-messages';
import { useBirthInputStore } from '@/stores/birth-input-store';

/** 원국 순서: 오른쪽에서 왼쪽으로 년·월·일·시 (화면에는 시주부터 왼쪽에 놓는다) */
const PILLAR_COLUMNS = [
  ['hour', '시주'],
  ['day', '일주'],
  ['month', '월주'],
  ['year', '년주'],
] as const;

/** 입력 요약 한 줄 (예: 양력 1990년 5월 15일 14시 30분 · 여 · 서울특별시 종로구) */
function describeInput(input: BirthInput): string {
  const { date, time } = input;
  const calendar = date.calendar === 'lunar' ? (date.isLeapMonth ? '음력 윤달' : '음력') : '양력';
  const day = `${String(date.year)}년 ${String(date.month)}월 ${String(date.day)}일`;
  const clock = time.known ? `${String(time.hour)}시 ${String(time.minute)}분` : '시각 모름';
  const sex = input.sex === 'male' ? '남' : '여';
  return `${calendar} ${day} ${clock} · ${sex} · ${input.place.name}`;
}

/** 여덟 글자 (시각을 모르면 시주는 ?) */
function PillarRow({ pillars }: { pillars: FourPillars }) {
  return (
    <dl className="grid grid-cols-4 gap-2 text-center">
      {PILLAR_COLUMNS.map(([position, label]) => {
        const ganji = pillars[position];
        return (
          <div key={position} className="space-y-1 rounded-lg border bg-card py-3">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-hanja text-3xl leading-tight">
              {ganji === null ? (
                '?'
              ) : (
                <>
                  <span className="block">{ganji.stem}</span>
                  <span className="block">{ganji.branch}</span>
                </>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** 입력으로 돌아가는 단추 */
function BackToForm({ label }: { label: string }) {
  return (
    <Button asChild variant="outline" className="w-full sm:w-auto">
      <Link href="/">{label}</Link>
    </Button>
  );
}

/**
 * 계산 결과 요약 (임시). 원국표·경계 출생 안내·모드별 내용은 T1.13에서 붙인다.
 * 입력은 메모리에만 있어 새로 고침하면 사라진다 (NFR-PRIV-02).
 */
export function SajuSummary() {
  const entry = useBirthInputStore((state) => state.entry);
  const outcome = useMemo(() => (entry === null ? null : calculateSaju(entry.input)), [entry]);
  if (entry === null || outcome === null) {
    return (
      <section className="space-y-4">
        <h1 className="text-xl font-bold">입력한 사주 정보가 없습니다</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          입력값은 이 기기에 저장하지 않아서 새로 고침하면 지워집니다.
        </p>
        <BackToForm label="사주 입력하기" />
      </section>
    );
  }
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-bold">사주 여덟 글자</h1>
      <p className="text-sm text-muted-foreground">{describeInput(entry.input)}</p>
      {outcome.ok ? (
        <PillarRow pillars={outcome.result.pillars} />
      ) : (
        <p className="text-sm text-destructive">{birthDateErrorMessage(outcome.error)}</p>
      )}
      <p className="text-sm text-muted-foreground">원국표와 해설은 준비 중입니다.</p>
      <BackToForm label="입력 고치기" />
    </section>
  );
}
