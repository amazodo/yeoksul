import type { NextConfig } from 'next';

/** Next.js 설정: 엔진·지식 패키지는 TypeScript 원본을 내보내므로 함께 변환한다 */
const nextConfig: NextConfig = {
  transpilePackages: ['@yeoksul/engine', '@yeoksul/knowledge'],
  // 린트는 저장소 루트의 ESLint(pnpm lint)가 맡는다
  eslint: { ignoreDuringBuilds: true },
  // radix-ui 묶음 패키지에서 쓰는 모듈만 번들에 넣는다 (shadcn 버튼은 Slot만 쓴다)
  experimental: { optimizePackageImports: ['radix-ui'] },
};

export default nextConfig;
