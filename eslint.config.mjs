// @ts-check
import js from '@eslint/js'
import nextPlugin from '@next/eslint-plugin-next'
import reactHooks from 'eslint-plugin-react-hooks'
import importPlugin from 'eslint-plugin-import'
import tseslint from 'typescript-eslint'

const noTypeSuppressionRule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow suppressing TypeScript type checks with eslint-disable or @ts-ignore',
    },
    schema: [],
  },
  /** @param {import('eslint').Rule.RuleContext} context */
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          const text = comment.value.trim()
          const isBlanketDisable = /^eslint-disable(?:-next-line|-line)?\s*(?:--.*)?$/.test(text)
          const isAnyDisable =
            /^eslint-disable(?:-next-line|-line)?\b/.test(text) &&
            text.includes('@typescript-eslint/no-explicit-any')
          const isTsIgnore = /^@ts-(?:ignore|nocheck)\b/.test(text)

          if (isBlanketDisable || isAnyDisable || isTsIgnore) {
            context.report({
              loc: comment.loc,
              message:
                'Fix the underlying TypeScript type instead of suppressing type checks with eslint-disable or @ts-ignore.',
            })
          }
        }
      },
    }
  },
}

/** @type {import('eslint').Linter.FlatConfig[]} */
export default [
  { ignores: ['.next/**', 'node_modules/**', 'dist/**', 'build/**'] },
  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        window: 'readonly',
        document: 'readonly',
        localStorage: 'readonly',
        fetch: 'readonly',
        console: 'readonly',
        process: 'readonly',
        require: 'readonly',
        module: 'readonly',
        __dirname: 'readonly',
      },
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  nextPlugin.flatConfig.recommended,
  {
    settings: { react: { version: 'detect' } },
    plugins: {
      'react-hooks': reactHooks,
      import: importPlugin,
      local: { rules: { 'no-type-suppression': noTypeSuppressionRule } },
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'no-console': ['warn', { allow: ['error', 'warn'] }],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'import/no-anonymous-default-export': 'off',
      'local/no-type-suppression': 'error',
      '@next/next/no-img-element': 'off',
      '@next/next/no-page-custom-font': 'off',
    },
  },
  {
    files: [
      '**/*.config.{js,cjs,mjs,ts}',
      'postcss.config.*',
      'eslint.config.*',
      'tailwind.config.*',
    ],
    languageOptions: {
      globals: {
        require: 'readonly',
        module: 'readonly',
        __dirname: 'readonly',
        process: 'readonly',
      },
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      'no-undef': 'off',
    },
  },
]
