// ESLint 설정 — 코딩 규칙(PLAN 3.1)을 자동으로 검사한다.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import nextPlugin from '@next/eslint-plugin-next';
import jsdoc from 'eslint-plugin-jsdoc';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// 함수 길이 상한 (PLAN 3.1: 함수는 30줄 이하)
const MAX_FUNCTION_LINES = 30;

export default defineConfig(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.next/**',
      '**/coverage/**',
      'packages/*/src/generated/**',
      'apps/web/next-env.d.ts',
      'apps/web/playwright-report/**',
      'apps/web/test-results/**',
    ],
  },
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: { jsdoc },
    rules: {
      // any 금지
      '@typescript-eslint/no-explicit-any': 'error',
      // console 금지: 앱 로그는 로깅 라이브러리, CLI 출력은 process.stdout/stderr
      'no-console': 'error',
      // 매직 넘버 금지: 의미 있는 이름의 상수로 정의한다
      'no-magic-numbers': 'off',
      '@typescript-eslint/no-magic-numbers': [
        'error',
        {
          ignore: [-1, 0, 1],
          ignoreArrayIndexes: true,
          ignoreDefaultValues: true,
          ignoreEnums: true,
          ignoreNumericLiteralTypes: true,
          ignoreReadonlyClassProperties: true,
          ignoreTypeIndexes: true,
        },
      ],
      // 함수가 길어지면 분리를 검토한다
      'max-lines-per-function': [
        'warn',
        { max: MAX_FUNCTION_LINES, skipBlankLines: true, skipComments: true },
      ],
      // 공개 함수에는 간단한 JSDoc을 단다
      'jsdoc/require-jsdoc': [
        'warn',
        {
          publicOnly: true,
          require: { FunctionDeclaration: true, ArrowFunctionExpression: true },
        },
      ],
      // 네이밍: 변수·함수 camelCase, 상수 UPPER_CASE, 타입·컴포넌트 PascalCase
      '@typescript-eslint/naming-convention': [
        'error',
        { selector: 'default', format: ['camelCase'], leadingUnderscore: 'allow' },
        { selector: 'variable', format: ['camelCase', 'UPPER_CASE', 'PascalCase'] },
        { selector: 'function', format: ['camelCase', 'PascalCase'] },
        { selector: 'typeLike', format: ['PascalCase'] },
        { selector: 'enumMember', format: ['PascalCase', 'UPPER_CASE'] },
        { selector: 'objectLiteralProperty', format: null },
        { selector: 'import', format: null },
      ],
    },
  },
  {
    // 패키지 소스는 브라우저에서도 실행되므로 Node 전용 모듈과 전역을 쓰지 않는다 (파일 입출력은 scripts/에서).
    // 테스트가 기준 데이터를 읽느라 패키지에 Node 타입이 켜져 있으므로, 전역(process 등)도 여기서 막는다.
    // 테스트만 불러 쓰는 도우미(*.fixture.ts, index에서 내보내지 않음)는 테스트처럼 본다
    files: ['packages/*/src/**/*.ts'],
    ignores: ['**/*.test.ts', '**/*.fixture.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        ...['process', 'Buffer', 'global', '__dirname', '__filename', 'require', 'module'].map(
          (name) => ({
            name,
            message:
              '패키지 소스(src)에서는 Node 전역을 쓰지 않습니다. scripts/나 테스트로 옮기세요.',
          }),
        ),
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(node:|fs$|path$|url$|os$|child_process$)',
              message:
                '패키지 소스(src)에서는 Node 전용 모듈을 쓰지 않습니다. scripts/로 옮기세요.',
            },
          ],
        },
      ],
    },
  },
  {
    // 웹 앱 (Next.js App Router, T1.11): React 훅 규칙, Next.js 권장 규칙, 브라우저 전역
    files: ['apps/web/**/*.ts', 'apps/web/**/*.tsx'],
    plugins: { '@next/next': nextPlugin, 'react-hooks': reactHooks },
    languageOptions: { globals: globals.browser },
    settings: { next: { rootDir: 'apps/web/' } },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
      ...reactHooks.configs.recommended.rules,
    },
  },
  {
    // 스파이크(비교 실험) 스크립트는 천문 공식의 계수를 그대로 쓰고, 측정 절차를 한 함수에 둔다 (T1.3)
    files: ['packages/*/scripts/spike/**/*.ts'],
    rules: {
      '@typescript-eslint/no-magic-numbers': 'off',
      'max-lines-per-function': 'off',
    },
  },
  {
    // 테스트는 기대값 숫자를 직접 쓰고, 긴 시나리오를 허용한다
    files: ['**/*.test.ts', '**/*.test.tsx', 'apps/web/e2e/**/*.ts'],
    rules: {
      '@typescript-eslint/no-magic-numbers': 'off',
      'max-lines-per-function': 'off',
    },
  },
  {
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: { globals: globals.node },
  },
  prettier,
);
