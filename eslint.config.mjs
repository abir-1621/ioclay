import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const config = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: ['.next/**', 'node_modules/**', 'public/**', 'prototypes/**', 'playwright-report/**', 'test-results/**'],
  },
  {
    rules: {
      // Keep UI text in message files: flag raw string literals inside JSX.
      'react/jsx-no-literals': ['warn', { noStrings: false, ignoreProps: true, allowedStrings: ['·', '→', '←', '/', '|', '—', '+', '*', ':', '(', ')', '1', '0'] }],
    },
  },
  {
    files: ['src/app/**/styleguide/**', 'tests/**', 'scripts/**'],
    rules: { 'react/jsx-no-literals': 'off' },
  },
];

export default config;
