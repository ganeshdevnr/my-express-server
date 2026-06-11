import { describe, expect, it } from 'vitest'
import { createTestClient } from '../helpers/app.ts'
import { signUpUser } from '../factories/users.ts'

describe('habit routes', () => {
  it('requires authentication to list habits', async () => {
    const client = await createTestClient()

    const response = await client.get('/api/habits').expect(401)

    expect(response.body).toEqual({ message: 'Not Authenticated' })
  })

  it('creates a habit for the authenticated user', async () => {
    const client = await createTestClient()
    const user = await signUpUser(client)

    const response = await client
      .post('/api/habits')
      .set('Authorization', `Bearer ${user.token}`)
      .send({ name: 'Read', description: 'Read every morning' })
      .expect(201)

    expect(response.body).toMatchObject({
      name: 'Read',
      description: 'Read every morning',
      userId: user.id,
    })
  })

  it('lists only habits belonging to the authenticated user', async () => {
    const client = await createTestClient()
    const firstUser = await signUpUser(client, { email: 'first@example.com' })
    const secondUser = await signUpUser(client, { email: 'second@example.com' })

    await client
      .post('/api/habits')
      .set('Authorization', `Bearer ${firstUser.token}`)
      .send({ name: 'Read', description: 'Read every morning' })

    await client
      .post('/api/habits')
      .set('Authorization', `Bearer ${secondUser.token}`)
      .send({ name: 'Run', description: 'Run every evening' })

    const response = await client
      .get('/api/habits')
      .set('Authorization', `Bearer ${firstUser.token}`)
      .expect(200)

    expect(response.body).toHaveLength(1)
    expect(response.body[0]).toMatchObject({
      name: 'Read',
      userId: firstUser.id,
    })
  })
})
