import { defineConfig, devices } from '@playwright/test';

/** 기기 프로필 e2e (휴대폰 에뮬레이션·LCP) 파일 */
const DEVICE_SPEC = 'devices.spec.ts';
/** 실제 망을 거치므로 로컬보다 넉넉히 기다린다 (밀리초) */
const REMOTE_TEST_TIMEOUT_MS = 90_000;
const REMOTE_EXPECT_TIMEOUT_MS = 15_000;

/** 점검할 배포 주소 (예: https://yeoksul.vercel.app) */
const baseURL = process.env.E2E_BASE_URL ?? '';
if (baseURL === '') throw new Error('E2E_BASE_URL에 점검할 배포 주소를 넣어 주세요');

/**
 * 배포 주소 점검 (T6.7): 로컬 서버를 띄우지 않고 배포된 화면에 e2e 전체를 돌린다.
 * 데스크톱 Chrome·Edge·WebKit과 휴대폰 에뮬레이션(iPhone 13 WebKit, Pixel 7 Chromium·LCP).
 * AI 다듬기 응답은 로컬과 같이 page.route로 흉내 내므로 배포된 서버의 Claude를 부르지 않는다.
 * 실행: E2E_BASE_URL=https://yeoksul.vercel.app pnpm web:e2e:remote
 */
export default defineConfig({
  testDir: './e2e',
  reporter: [['list']],
  timeout: REMOTE_TEST_TIMEOUT_MS,
  expect: { timeout: REMOTE_EXPECT_TIMEOUT_MS },
  use: { baseURL },
  projects: [
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'] }, testIgnore: DEVICE_SPEC },
    {
      name: 'desktop-edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
      testIgnore: DEVICE_SPEC,
    },
    { name: 'desktop-webkit', use: { ...devices['Desktop Safari'] }, testIgnore: DEVICE_SPEC },
    { name: 'iphone-13-webkit', use: { ...devices['iPhone 13'] }, testMatch: DEVICE_SPEC },
    { name: 'pixel-7-chromium', use: { ...devices['Pixel 7'] }, testMatch: DEVICE_SPEC },
  ],
});
