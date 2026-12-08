import globals from 'globals';
import tsParser from '@typescript-eslint/parser';
import eslintConfigPrettier from 'eslint-config-prettier';
import react from 'eslint-plugin-react';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import vitest from '@vitest/eslint-plugin';

const cleanGlobals = (scope) =>
  Object.fromEntries(Object.entries(scope).map(([name, value]) => [name.trim(), value]));

export default [
  {
    ignores: ['node_modules/**', '**/lib/**', '**/dist/**', 'packages/pdfkit/**'],
  },
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      globals: {
        ...cleanGlobals(globals.browser),
        ...cleanGlobals(globals.node),
        URL: 'readonly',
        BROWSER: 'readonly',
        Atomics: 'readonly',
        SharedArrayBuffer: 'readonly',
      },
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
      sourceType: 'module',
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    plugins: {
      '@typescript-eslint': typescriptEslint,
    },
    rules: {
      ...eslintConfigPrettier.rules,
      'arrow-body-style': 'off',
      'default-case-last': 'off',
      'default-param-last': 'off',
      'func-names': 'off',
      'no-cond-assign': 'warn',
      'no-continue': 'warn',
      'no-promise-executor-return': 'off',
      'no-underscore-dangle': 'off',
      'no-use-before-define': 'warn',
      'prefer-destructuring': 'warn',
      'prefer-exponentiation-operator': 'warn',
      'prefer-object-spread': 'off',
      'react/destructuring-assignment': 'off',
      'react/function-component-definition': 'off',
      'react/jsx-filename-extension': 'off',
      'react/jsx-props-no-spreading': 'off',
      'react/jsx-no-useless-fragment': 'off',
      'react/prop-types': 'off',
      'react/state-in-constructor': 'off',
    },
  },
  {
    files: [
      '**/*.test.js',
      '**/*.test.jsx',
      '**/*.test.ts',
      '**/*.test.tsx',
      '**/tests/**/*.js',
      '**/tests/**/*.jsx',
      '**/tests/**/*.ts',
      '**/tests/**/*.tsx',
      'rollup.config.js',
      'vitest.config.js',
      'vitest.*.config.js',
      'vitest.setup.js',
    ],
    plugins: {
      vitest,
    },
  },
];
