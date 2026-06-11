import type { Test } from 'supertest'

type TestClient = {
  post: (url: string) => Test
}

export async function signUpUser(
  client: TestClient,
  overrides: Partial<{ email: string; password: string }> = {},
) {
  const user = {
    email: overrides.email ?? `user-${crypto.randomUUID()}@example.com`,
    password: overrides.password ?? 'password123',
  }

  const response = await client.post('/api/auth/signup').send(user)

  return {
    ...user,
    id: response.body.user?.id as string,
    token: response.body.token as string,
    response,
  }
}
