import { EvidenceSection } from './evidence-section';
import { Hero } from './hero';
import { ServiceMenu } from './service-menu';

/** 첫 화면 내용 (T16.1): 제목·윤도·사주 입력 폼, 모든 화면의 메뉴, 근거 보기 예시 */
export function HomeContent() {
  return (
    <>
      <Hero />
      <ServiceMenu />
      <EvidenceSection />
    </>
  );
}
