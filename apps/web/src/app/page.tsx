import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { HOME_PATH } from '@/features/navigation/paths';

/** 첫 화면. 결과 화면으로 갈 때 페이지를 새로 열지 않아, AI 상담을 켰는지(빌드 때)를 여기서도 넘긴다 */
export default function HomePage() {
  return (
    <AppScreens
      path={HOME_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
