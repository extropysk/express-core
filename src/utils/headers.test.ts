import { describe, expect, it } from 'vitest'
import { getHeader } from './headers'

describe('getHeader', () => {
  it('reads a Web Headers object case-insensitively', () => {
    expect(getHeader(new Headers({ Cookie: 'a=1' }), 'cookie')).toBe('a=1')
  })

  it('reads Node headers', () => {
    expect(getHeader({ cookie: 'a=1' }, 'Cookie')).toBe('a=1')
  })

  it('joins repeated Node headers', () => {
    expect(getHeader({ 'x-a': ['1', '2'] }, 'x-a')).toBe('1, 2')
  })

  it('returns undefined for a missing header', () => {
    expect(getHeader(new Headers(), 'cookie')).toBeUndefined()
    expect(getHeader(undefined, 'cookie')).toBeUndefined()
  })
})
