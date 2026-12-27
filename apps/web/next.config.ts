import type { NextConfig } from 'next';

/** 개발 서버(빠른 새로 고침)는 eval을 쓰므로 개발 때만 허용한다 */
const DEV_SCRIPT_SOURCES = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '';

/**
 * 전체 CSP (T8.6): 스크립트·연결·이미지·글꼴은 이 사이트에서만 받는다 (공유 이미지 미리보기는 blob:).
 * Next.js가 HTML에 넣는 인라인 스크립트 때문에 script-src에 'unsafe-inline'을 둔다.
 * nonce는 모든 페이지를 요청마다 그리게 해 CDN에 미리 만든 페이지를 잃으므로 넣지 않았다 (T8.6 기록).
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${DEV_SCRIPT_SOURCES}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

/**
 * 모든 응답에 붙이는 보안 머리글 (T6.6). 주소에 개인정보가 없어도 다른 사이트로 주소를 보내지 않고,
 * 다른 사이트가 이 화면을 틀 안에 넣지 못하게 한다. 쓰지 않는 기기 기능(카메라·마이크·위치)은 막는다.
 */
const SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'no-referrer' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Content-Security-Policy', value: CONTENT_SECURITY_POLICY },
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
