import request from 'supertest'

export async function createTestClient() {
  const { default: app } = await import('../../src/app.ts')
  return request(app)
}
