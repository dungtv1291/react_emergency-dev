import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';
export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      prettier.configs.recommended // Prettier 권장 규칙 적용
    ],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest', // 최신 ECMAScript 버전 지원
        ecmaFeatures: { jsx: true }, // JSX 지원
        sourceType: 'module' // ECMAScript 모듈 사용
      }
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      prettier: prettierPlugin // Prettier 플러그인 추가
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...react.configs.recommended.rules, // React 권장 규칙 적용
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true }
      ],
      'unused-imports/no-unused-imports': 'error' // 사용하지 않는 import를 제거
    },
    'prettier/prettier': 'error' // Prettier 규칙을 위반하면 ESLint에서 에러로 처리
  }
);
