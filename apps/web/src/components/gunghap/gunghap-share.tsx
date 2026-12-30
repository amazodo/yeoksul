import { useState } from 'react';

import { BirthToggle, ShareImagePanel } from '@/components/share/share-image-panel';
import { GUNGHAP_FILE, gunghapImageOf } from '@/features/gunghap/draw-gunghap-card';
import {
  gunghapCardOf,
  NO_BIRTH,
  type GunghapBirthChoice,
  type GunghapInputs,
} from '@/features/gunghap/gunghap-card';
import {
  GUNGHAP_PARTIES,
  PARTY_NAMES,
  type GunghapParty,
  type GunghapResults,
} from '@/features/gunghap/gunghap-view';
import type { ViewMode } from '@/stores/view-mode-store';

/** 생년월일시 넣기 칸의 이름. 상대 것은 따로 고른다 (FR-GH-10) */
const TOGGLE_LABELS: Readonly<Record<GunghapParty, string>> = {
  mine: '내 생년월일시·성별·출생지 넣기',
  partner: '상대의 생년월일시·성별·출생지 넣기',
};

/** 무엇이 들어가는지와 상대에게 먼저 물어보라는 안내 (FR-GH-09) */
function ShareGuide({ partnerBirth }: { partnerBirth: boolean }) {
  return (
    <>
      <p className="text-sm text-muted-foreground">
        두 사람을 부르는 한 줄과 태어난 날의 두 글자, 필요한 기운, 위의 풀이를 이미지로 만들어요.
        이미지는 이 기기에서만 만들고 서버로 보내지 않아요. 여덟 글자를 모두 넣으면 태어난 날을
        거꾸로 찾을 수 있어서, 두 글자만 넣어요.
      </p>
      <p className="rounded-lg border border-notice-border bg-notice p-3 text-sm leading-relaxed">
        <strong>상대에게 먼저 물어보고 공유해 주세요.</strong>{' '}
        {partnerBirth
          ? '상대의 생년월일시와 출생지가 이미지에 그대로 보여요.'
          : '상대의 사주로 읽은 풀이가 들어 있어요.'}
      </p>
    </>
  );
}

/** 누구의 생년월일시를 넣을지 (기본은 둘 다 꺼짐) */
function BirthChoices(props: {
  birth: GunghapBirthChoice;
  onChange: (birth: GunghapBirthChoice) => void;
}) {
  const { birth, onChange } = props;
  return (
    <div className="space-y-2">
      {GUNGHAP_PARTIES.map((party) => (
        <BirthToggle
          key={party}
          label={TOGGLE_LABELS[party]}
          checked={birth[party]}
          onChange={(checked) => {
            onChange({ ...birth, [party]: checked });
          }}
        />
      ))}
    </div>
  );
}

/** 미리보기의 대체 글: 누구의 생년월일시가 들었는지까지 */
function altOf(included: readonly GunghapParty[]): string {
  const births = included.map((party) => `, ${PARTY_NAMES[party]}의 생년월일시·출생지`);
  return `궁합 이미지 미리보기: 두 사람을 부르는 한 줄, 태어난 날의 글자, 필요한 기운, 풀이${births.join('')}`;
}

/**
 * 궁합 이미지 (T10.6, FR-GH-10): 두 사람의 생년월일시는 기본으로 빼고, 내 것과 상대 것을 따로 고른다.
 * 상대를 고치러 가면 이 칸이 사라져서, 고른 것도 만든 이미지도 다음 상대에게 이어지지 않는다
 */
export function GunghapShare(props: {
  inputs: GunghapInputs;
  results: GunghapResults;
  mode: ViewMode;
}) {
  const [birth, setBirth] = useState<GunghapBirthChoice>(NO_BIRTH);
  const card = gunghapCardOf(props.inputs, props.results, { birth, mode: props.mode });
  const included = GUNGHAP_PARTIES.filter((party) => birth[party]);
  return (
    <ShareImagePanel
      titleId="gunghap-share-title"
      title="궁합 이미지"
      contentKey={JSON.stringify(card)}
      source={gunghapImageOf(card)}
      file={GUNGHAP_FILE}
      alt={altOf(included)}
      includeBirth={included.join(' ')}
    >
      <ShareGuide partnerBirth={birth.partner} />
      <BirthChoices birth={birth} onChange={setBirth} />
    </ShareImagePanel>
  );
}
