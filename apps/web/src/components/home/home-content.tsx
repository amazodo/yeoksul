import { BirthForm } from '@/components/birth-form/birth-form';
import { LinkedEntry } from '@/components/saju/linked-entry';
import { GanjiPreview } from './ganji-preview';
import { ModeHint } from './mode-hint';

/** 사주를 넣지 않아도 볼 수 있는 것: 작명·이름 풀이, 주역 점, 날 고르기, 집 살펴보기 */
function OpenEntries() {
  return (
    <>
      <LinkedEntry id="naming" />
      <LinkedEntry id="iching" />
      <LinkedEntry id="daypick" />
      <LinkedEntry id="house" />
    </>
  );
}

/** 첫 화면 내용: 한 줄 소개와 사주 입력 폼 (360px 한 화면, FR-IN-07), 아래에 모드 안내와 간지 미리 보기 */
export function HomeContent() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-xl leading-snug font-bold sm:text-3xl">근거를 보여주는 사주 분석</h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            계산은 이 기기의 브라우저 안에서만 하고, 입력값은 저장하지 않습니다.
          </p>
        </div>
        <BirthForm />
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">무엇을 보여 주나요</h2>
        <p className="leading-relaxed">
          생년월일시와 출생지로 사주 여덟 글자를 세우고, 판단마다 어느 이론과 문헌에서 나왔는지 함께
          보여줍니다.
        </p>
        <ModeHint />
      </section>
      <OpenEntries />
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">간지 22자</h2>
        <GanjiPreview />
      </section>
    </div>
  );
}
