import { GanjiPreview } from '@/components/home/ganji-preview';
import { ModeHint } from '@/components/home/mode-hint';
import { Button } from '@/components/ui/button';

/** 첫 화면: 서비스 소개, 화면 모드 안내, 간지 미리 보기. 입력 폼은 T1.12에서 붙인다 */
export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold leading-snug sm:text-3xl">근거를 보여주는 사주 분석</h1>
        <p className="leading-relaxed">
          생년월일시와 출생지로 사주 여덟 글자를 세우고, 판단마다 어느 이론과 문헌에서 나왔는지 함께
          보여줍니다. 계산은 이 기기의 브라우저 안에서만 합니다.
        </p>
        <ModeHint />
        <Button type="button" disabled className="w-full sm:w-auto">
          사주 입력 (준비 중)
        </Button>
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">간지 22자</h2>
        <GanjiPreview />
      </section>
    </div>
  );
}
