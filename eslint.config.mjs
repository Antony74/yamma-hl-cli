import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import unicorn from 'eslint-plugin-unicorn';

export default defineConfig(
    globalIgnores(['coverage', 'dist', 'docs', 'yamma']),
    eslint.configs.recommended,
    tseslint.configs.recommended,
    {
        plugins: { unicorn },

        rules: {
            curly: 'error',
            eqeqeq: 'error',
            'func-style': ['error', 'expression'],
            'prefer-arrow-callback': 'error',
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                },
            ],
            'unicorn/switch-case-braces': ['error', 'always'],
        },
    },
    {
        files: ['**/*.ts'],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            '@typescript-eslint/no-unnecessary-type-assertion': 'error',
        },
    },
    {
        files: ['**/*.js'],
        languageOptions: { globals: globals.node },
        rules: { '@typescript-eslint/no-require-imports': 'off' },
    },
);
