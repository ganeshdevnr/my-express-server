import { describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { validateParams } from '../../src/middleware/validateParams.ts'

describe('validateParams', () => {
  it('passes parsed params to the next middleware', () => {
    const req = { params: { habitId: crypto.randomUUID() } }
    const res = { status: vi.fn(), json: vi.fn() }
    const next = vi.fn()
    const middleware = validateParams(z.object({ habitId: z.uuid() }))

    middleware(req as never, res as never, next)

    expect(next).toHaveBeenCalledOnce()
    expect(res.status).not.toHaveBeenCalled()
  })

  it('returns 400 when params are invalid', () => {
    const req = { params: { habitId: 'not-a-uuid' } }
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() }
    const next = vi.fn()
    const middleware = validateParams(z.object({ habitId: z.uuid() }))

    middleware(req as never, res as never, next)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ errors: expect.any(Array) })
    expect(next).not.toHaveBeenCalled()
  })
})
