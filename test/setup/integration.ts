import { afterAll, beforeEach } from 'vitest'
import { configureTestEnv } from './env.ts'
import { closeDatabase, resetDatabase } from './db.ts'

configureTestEnv()

beforeEach(async () => {
  await resetDatabase()
})

afterAll(async () => {
  await closeDatabase()
})
