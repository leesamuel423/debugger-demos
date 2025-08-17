export default {
  testEnvironment: 'node',
  testMatch: ['**/tests/*.test.js'],
  collectCoverageFrom: [
    'problems/*.js',
    '!**/node_modules/**'
  ],
  coverageDirectory: 'coverage',
  verbose: true,
  transform: {}
};