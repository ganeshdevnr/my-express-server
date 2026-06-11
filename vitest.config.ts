import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    globals: false,
    setupFiles: ['./test/setup/integration.ts'],
    include: ['test/**/*.unit.test.ts', 'test/**/*.integration.test.ts'],
    restoreMocks: true,
    fileParallelism: false
  },
})
