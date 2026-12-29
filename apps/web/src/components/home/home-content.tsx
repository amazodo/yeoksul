import { EvidenceSection } from './evidence-section';
import { Hero } from './hero';
import { OpenOutside } from './open-outside';
import { ServiceMenu } from './service-menu';

/** 첫 화면 내용 (T16.1): 제목·윤도·사주 입력 폼, 모든 화면의 메뉴, 풀이 예시. 앱 안에서 열면 맨 위에 안내 */
export function HomeContent() {
  return (
    <>
      <OpenOutside />
      <Hero />
      <ServiceMenu />
      <EvidenceSection />
    </>
  );
}
