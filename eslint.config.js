import tseslint from 'typescript-eslint';

export default [{ ignores: ['build/', '.svelte-kit/'] }, ...tseslint.configs.recommended];
