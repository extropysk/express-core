import { describe, expect, it } from 'vitest'
import { Action, Guard } from './guard'

const guard = new Guard({
  getRolePermissions: () => [],
  getCurrentTenant: (_user, cookie) => cookie?.match(/tenant=(\w+)/)?.[1] ?? null,
  tenants: { arrayField: 'groups', arrayGroupField: 'group', groupField: 'group' },
})

const user = {
  id: 'u1',
  collection: 'users',
  email: 'a@b.c',
  groups: [
    { group: 'g1', permissions: [{ subject: 'invoicing', action: Action.READ_WRITE }] },
    { group: 'g2', permissions: [{ subject: 'invoicing', action: Action.READ }] },
  ],
}

describe('Guard.checkPermission', () => {
  it('limits to the selected tenant from Web Headers (Payload 3)', () => {
    const access = guard.checkPermission('invoicing', Action.READ)
    const result = access({ req: { user, headers: new Headers({ cookie: 'tenant=g2' }) } })
    expect(result).toEqual({ group: { in: ['g2'] } })
  })

  it('limits to the selected tenant from Node headers (Express)', () => {
    const access = guard.checkPermission('invoicing', Action.READ)
    const result = access({ req: { user, headers: { cookie: 'tenant=g2' } } })
    expect(result).toEqual({ group: { in: ['g2'] } })
  })

  it('returns all permitted groups without a tenant cookie', () => {
    const access = guard.checkPermission('invoicing', Action.UPDATE)
    expect(access({ req: { user, headers: new Headers() } })).toEqual({ group: { in: ['g1'] } })
  })
})
