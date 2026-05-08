// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const jest = require('eslint-plugin-jest');
const globals = require('globals');

module.exports = defineConfig([
  expoConfig,

  {
    files: ['**/*.test.js', '**/*.test.ts', '**/*.test.tsx'],
    plugins: {
      jest,
    },
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },

  {
    ignores: ['dist/*'],
  },
]);