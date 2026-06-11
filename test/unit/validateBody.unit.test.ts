import { describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { validateBody } from '../../src/middleware/validateBody.ts'

describe('validateBody', () => {
  it('passes parsed data to the next middleware', () => {
    const req = { body: { name: 'Morning run' } }
    const res = { status: vi.fn(), json: vi.fn() }
    const next = vi.fn()
    const middleware = validateBody(z.object({ name: z.string().min(1) }))

    middleware(req as never, res as never, next)

    expect(req.body).toEqual({ name: 'Morning run' })
    expect(next).toHaveBeenCalledOnce()
    expect(res.status).not.toHaveBeenCalled()
  })

  it('returns 400 when the body is invalid', () => {
    const req = { body: { name: '' } }
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() }
    const next = vi.fn()
    const middleware = validateBody(z.object({ name: z.string().min(1) }))

    middleware(req as never, res as never, next)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ errors: expect.any(Array) })
    expect(next).not.toHaveBeenCalled()
  })
})
