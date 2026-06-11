const fallbackJwtSecret = 'test_jwt_secret_must_be_at_least_32_chars'

export function configureTestEnv() {
  process.env.NODE_ENV = 'test'
  process.env.JWT_SECRET ??= fallbackJwtSecret
  process.env.PORT ??= '3000'
  process.env.APP_STAGE ??= 'test'

  if (process.env.TEST_DATABASE_URL) {
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
  }
}
