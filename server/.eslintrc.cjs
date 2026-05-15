module.exports = {
  root: true,
  extends: ['@polling-platform/eslint-config'],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
  },
  env: {
    node: true,
    es2020: true,
  },
};
