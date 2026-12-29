import { BirthForm } from '@/components/birth-form/birth-form';
import { HOME_HEADLINE } from '@/lib/display-text';

import { DialPlate } from './dial-plate';
import { GanjiDial } from './ganji-dial';

/**
 * 윤도의 자리. 휴대폰에서는 제목 오른쪽 남은 칸에 두고, 글자를 키워 제목이 넓어지면 그만큼 오른쪽으로 밀려
 * 제목과 겹치지 않는다 (T18.9)
 */
const DIAL_CLASS =
  'absolute -top-1.5 left-[max(-1.125rem,calc(100%-11.75rem))] w-[18.75rem] min-[380px]:-top-2.5 md:top-auto md:-bottom-56 md:left-1/2 md:w-[30rem] md:-translate-x-1/2 lg:-bottom-72 lg:w-[38rem]';

/** 제목과 윤도. 휴대폰에서는 낮은 띠에 윤도의 위쪽만, 넓은 화면에서는 아래에서 반쯤 떠오른다 */
function HeadlineBand() {
  return (
    <div className="relative flex overflow-clip bg-band px-4 pt-4 pb-4 text-band-foreground min-[380px]:pt-5 min-[380px]:pb-7 md:block md:overflow-visible md:bg-transparent md:px-0 md:pt-14 lg:pt-16">
      <div className="relative order-last flex-1 md:static">
        <GanjiDial plate={<DialPlate />} className={DIAL_CLASS} />
      </div>
      <h1 className="relative font-display text-[1.625rem] leading-[1.3] font-bold min-[380px]:text-3xl min-[380px]:leading-[1.3] md:text-4xl md:leading-tight lg:text-6xl lg:leading-[1.15]">
        <span className="block">{HOME_HEADLINE[0]} </span>
        <span className="block">{HOME_HEADLINE[1]}</span>
      </h1>
      <p className="relative mt-5 hidden max-w-md leading-relaxed break-keep text-band-muted lg:block">
        생년월일시와 출생지로 사주 여덟 글자를 세우고, 타고난 모습부터 10년의 운, 오늘의 운까지
        한자리에서 풀어 드립니다.
      </p>
    </div>
  );
}

/** 입력 폼. 휴대폰에서는 띠 아래의 종이에 바로, 넓은 화면에서는 흰 카드에 놓는다 (360px 한 화면, FR-IN-07) */
function FormPanel() {
  return (
    <div className="px-4 pt-3.5 md:relative md:z-10 md:my-10 md:self-center md:rounded-xl md:bg-card md:p-6 lg:my-14 lg:p-7">
      <BirthForm />
      <p className="mt-3 text-sm leading-relaxed break-keep text-muted-foreground">
        계산은 이 기기의 브라우저 안에서만 하고, 입력값은 서버로 보내지 않습니다.
      </p>
    </div>
  );
}

/** 첫 화면 위쪽 (T16.1): 제목, 오늘의 일진을 가리키는 윤도, 사주 입력 폼 */
export function Hero() {
  return (
    <section className="relative md:overflow-clip md:bg-band">
      <div className="mx-auto max-w-6xl md:grid md:grid-cols-[minmax(0,1fr)_22rem] md:gap-8 md:px-8 lg:min-h-[39rem] lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-14">
        <HeadlineBand />
        <FormPanel />
      </div>
    </section>
  );
}
