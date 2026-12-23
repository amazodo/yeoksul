'use client';

import { getSchoolProfile, listSchoolProfiles } from '@yeoksul/knowledge';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { JASI_RULE_LABELS, TRUE_SOLAR_TIME_LABELS } from '@/features/saju/labels';
import {
  isDefaultCalcSettings,
  JASI_RULE_CHOICES,
  TRUE_SOLAR_TIME_CHOICES,
  useCalcSettingsStore,
} from '@/stores/calc-settings-store';

import { SettingChoices } from './settings-choices';

/** 프로파일 단추 목록 (기본 프로파일이 맨 앞) */
const PROFILE_CHOICES = listSchoolProfiles().map((profile) => ({
  value: profile.id,
  label: profile.title,
}));

const JASI_CHOICES = JASI_RULE_CHOICES.map((value) => ({
  value,
  label: JASI_RULE_LABELS[value],
}));

const SOLAR_CHOICES = TRUE_SOLAR_TIME_CHOICES.map((value) => ({
  value,
  label: TRUE_SOLAR_TIME_LABELS[value],
}));

/** 설정 한 줄: 이름, 고르는 단추, 설명 */
function SettingRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium">{title}</p>
      {children}
    </div>
  );
}

/** '기본값으로' 단추와 저장 안내 */
function ResetRow() {
  const isDefault = useCalcSettingsStore(isDefaultCalcSettings);
  const reset = useCalcSettingsStore((state) => state.reset);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="button" variant="outline" size="sm" disabled={isDefault} onClick={reset}>
        기본값으로
      </Button>
      <p className="text-xs text-muted-foreground">
        계산 설정만 이 브라우저에 기억합니다. 사주 정보는 저장하지 않습니다.
      </p>
    </div>
  );
}

/** 학파 프로파일 고르기와 그 프로파일 설명 */
function ProfileRow() {
  const profileId = useCalcSettingsStore((state) => state.profileId);
  const setProfile = useCalcSettingsStore((state) => state.setProfile);
  return (
    <SettingRow title="학파 프로파일">
      <SettingChoices
        name="profile"
        label="학파 프로파일"
        choices={PROFILE_CHOICES}
        value={profileId}
        onChange={setProfile}
      />
      <p className="text-xs leading-relaxed text-muted-foreground">
        {getSchoolProfile(profileId).description}
      </p>
    </SettingRow>
  );
}

/** 자시 처리·진태양시 고르기. 덮어쓰지 않았으면 프로파일 값이 골라져 있다 */
function TimeRuleRows() {
  const state = useCalcSettingsStore();
  const { settings } = getSchoolProfile(state.profileId);
  return (
    <>
      <SettingRow title="자시 처리">
        <SettingChoices
          name="jasi-rule"
          label="자시 처리"
          choices={JASI_CHOICES}
          value={state.jasiRule ?? settings.jasiRule}
          onChange={state.setJasiRule}
        />
      </SettingRow>
      <SettingRow title="진태양시">
        <SettingChoices
          name="true-solar-time"
          label="진태양시"
          choices={SOLAR_CHOICES}
          value={state.trueSolarTime ?? settings.trueSolarTime}
          onChange={state.setTrueSolarTime}
        />
      </SettingRow>
    </>
  );
}

/**
 * 계산 설정 패널 (전문가 모드, T2.6): 학파 프로파일, 자시 처리, 진태양시.
 * 바꾸면 입력 스토어가 같은 사주를 그 자리에서 다시 계산한다.
 */
export function CalcSettingsPanel() {
  return (
    <section aria-labelledby="calc-settings-title" className="space-y-3 rounded-lg border p-3">
      <h2 id="calc-settings-title" className="font-semibold">
        계산 설정
      </h2>
      <ProfileRow />
      <TimeRuleRows />
      <ResetRow />
    </section>
  );
}
