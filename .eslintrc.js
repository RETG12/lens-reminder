module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    'react-hooks/react-compiler': 'error',
    'react/react-in-jsx-scope': 'off',
  },
  ignorePatterns: ['vendor/*'],
};
