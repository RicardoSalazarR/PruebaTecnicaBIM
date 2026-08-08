module.exports = {
  root: true,
  extends: '@react-native',
  overrides: [
    {
      files: ['mock-server/**/*.js'],
      env: { node: true },
    },
  ],
};
