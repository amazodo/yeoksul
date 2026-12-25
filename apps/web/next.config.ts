import type { NextConfig } from 'next';

/**
 * 모든 응답에 붙이는 보안 머리글 (T6.6). 주소에 개인정보가 없어도 다른 사이트로 주소를 보내지 않고,
 * 다른 사이트가 이 화면을 틀 안에 넣지 못하게 한다. 쓰지 않는 기기 기능(카메라·마이크·위치)은 막는다.
 */
const SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'no-referrer' },
  { key: 'X-Frame-Options', value: 'DENY' },
  {
    key: 'Content-Security-Policy',
    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
];

/** 모든 경로에 보안 머리글을 붙인다 */
function securityHeaders() {
  return Promise.resolve([{ source: '/:path*', headers: SECURITY_HEADERS }]);
}

/** Next.js 설정: 엔진·지식 패키지는 TypeScript 원본을 내보내므로 함께 변환한다 */
const nextConfig: NextConfig = {
  // 서버 종류를 알리지 않는다
  poweredByHeader: false,
  headers: securityHeaders,
  transpilePackages: ['@yeoksul/engine', '@yeoksul/knowledge'],
  // 서버 로그 라이브러리는 번들에 넣지 않고 Node에서 그대로 읽는다 (T5.7)
  serverExternalPackages: ['pino'],
  // 린트는 저장소 루트의 ESLint(pnpm lint)가 맡는다
  eslint: { ignoreDuringBuilds: true },
  // radix-ui 묶음 패키지에서 쓰는 모듈만 번들에 넣는다 (shadcn 버튼은 Slot만 쓴다)
  experimental: { optimizePackageImports: ['radix-ui'] },
};

export default nextConfig;
