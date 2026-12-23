import { defineConfig, devices } from '@playwright/test';

import base from './playwright.config';

/**
 * 휴대폰 기기 에뮬레이션 (T1.14, 실기기 확인 대체 — 사용자 결정 2026-12-23).
 * iPhone 13(WebKit)과 Pixel 7(Chromium) 프로필로 입력 → 원국표 → 풀이를 확인한다.
 * 실행: pnpm web:e2e:devices (WebKit 필요: pnpm exec playwright install webkit)
 */
export default defineConfig({
  ...base,
  testMatch: 'devices.spec.ts',
  testIgnore: [],
  projects: [
    { name: 'iphone-13-webkit', use: { ...devices['iPhone 13'] } },
    { name: 'pixel-7-chromium', use: { ...devices['Pixel 7'] } },
  ],
});
