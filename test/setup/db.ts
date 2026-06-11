function getTestDatabaseUrl() {
  const databaseUrl = process.env.TEST_DATABASE_URL

  if (!databaseUrl) {
    throw new Error('TEST_DATABASE_URL is required for integration tests')
  }

  const url = new URL(databaseUrl)
  const databaseName = url.pathname.replace(/^\//, '')

  if (!databaseName.includes('test')) {
    throw new Error(`Refusing to clean non-test database: ${databaseName}`)
  }

  return databaseUrl
}

export async function resetDatabase() {
  getTestDatabaseUrl()
  const { pool } = await import('../../src/db/index.ts')

  await pool.query(
    'TRUNCATE TABLE "habitTags", completions, tags, habits, users RESTART IDENTITY CASCADE',
  )
}

export async function closeDatabase() {
  if (!process.env.TEST_DATABASE_URL) {
    return
  }

  const { pool } = await import('../../src/db/index.ts')
  await pool.end()
}
