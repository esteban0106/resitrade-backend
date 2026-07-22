// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import boundaries from 'eslint-plugin-boundaries';
import importPlugin from 'eslint-plugin-import';

export default tseslint.config(
  {
    ignores: ['eslint.config.mjs', 'dist/**', 'node_modules/**'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
    },
  },
  // Import plugin: detectar ciclos
  {
    plugins: {
      import: importPlugin,
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
      },
    },
    rules: {
      'import/no-cycle': 'error',
      'import/no-self-import': 'error',
    },
  },
  // Boundaries plugin: regla de dependencia hexagonal
  {
    plugins: {
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        {
          type: 'domain',
          pattern: 'apps/*/src/domain',
        },
        {
          type: 'application',
          pattern: 'apps/*/src/application',
        },
        {
          type: 'infrastructure',
          pattern: 'apps/*/src/infrastructure',
        },
      ],
      'boundaries/ignore': ['**/*.spec.ts', '**/*.test.ts', '**/main.ts', '**/*.module.ts'],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          policies: [
            {
              // domain no puede importar de nadie externo (TypeScript puro)
              from: { type: 'domain' },
              allow: [{ type: 'domain' }],
            },
            {
              // application solo puede importar de domain
              from: { type: 'application' },
              allow: [{ type: 'domain' }, { type: 'application' }],
            },
            {
              // infrastructure puede importar de application y domain
              from: { type: 'infrastructure' },
              allow: [
                { type: 'domain' },
                { type: 'application' },
                { type: 'infrastructure' },
              ],
            },
          ],
        },
      ],
    },
  },
);
