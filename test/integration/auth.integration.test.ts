import { describe, expect, it } from 'vitest'
import { createTestClient } from '../helpers/app.ts'

describe('auth routes', () => {
  it('signs up a new user and returns a token', async () => {
    const client = await createTestClient()

    const response = await client
      .post('/api/auth/signup')
      .send({ email: 'user@example.com', password: 'password123' })
      .expect(200)

    expect(response.body.user).toMatchObject({ email: 'user@example.com' })
    expect(response.body.user.id).toEqual(expect.any(String))
    expect(response.body.token).toEqual(expect.any(String))
  })

  it('rejects duplicate signup emails', async () => {
    const client = await createTestClient()

    await client
      .post('/api/auth/signup')
      .send({ email: 'user@example.com', password: 'password123' })

    const response = await client
      .post('/api/auth/signup')
      .send({ email: 'user@example.com', password: 'password123' })
      .expect(409)

    expect(response.body).toEqual({ message: 'Email already in use' })
  })

  it('signs in an existing user with the correct password', async () => {
    const client = await createTestClient()

    await client
      .post('/api/auth/signup')
      .send({ email: 'user@example.com', password: 'password123' })

    const response = await client
      .post('/api/auth/signin')
      .send({ email: 'user@example.com', password: 'password123' })
      .expect(200)

    expect(response.body.token).toEqual(expect.any(String))
  })

  it('rejects signin with the wrong password', async () => {
    const client = await createTestClient()

    await client
      .post('/api/auth/signup')
      .send({ email: 'user@example.com', password: 'password123' })

    const response = await client
      .post('/api/auth/signin')
      .send({ email: 'user@example.com', password: 'wrong-password' })
      .expect(401)

    expect(response.body).toEqual({ message: 'Invalid Credentials' })
  })
})
