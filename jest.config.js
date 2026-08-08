module.exports = {
  preset: '@react-native/jest-preset',
  // Espejo del alias definido en metro.config.js y tsconfig.json.
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};
