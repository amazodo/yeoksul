import type { NextConfig } from 'next';

/** Next.js 설정: 엔진·지식 패키지는 TypeScript 원본을 내보내므로 함께 변환한다 */
const nextConfig: NextConfig = {
  transpilePackages: ['@yeoksul/engine', '@yeoksul/knowledge'],
  // 서버 로그 라이브러리는 번들에 넣지 않고 Node에서 그대로 읽는다 (T5.7)
  serverExternalPackages: ['pino'],
  // 린트는 저장소 루트의 ESLint(pnpm lint)가 맡는다
  eslint: { ignoreDuringBuilds: true },
  // radix-ui 묶음 패키지에서 쓰는 모듈만 번들에 넣는다 (shadcn 버튼은 Slot만 쓴다)
  experimental: { optimizePackageImports: ['radix-ui'] },
};

export default nextConfig;
