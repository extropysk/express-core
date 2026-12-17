import type { Request } from 'express'
import type { HeadersLike } from '@/utils/headers'

export type TypeWithID = {
  id: number | string
}

// No index signature: generated Payload user interfaces must be assignable to it
export type User = {
  collection: string
  email?: string
  id: number | string
}

/**
 * An Express request handled by a custom route. Payload 3 does not run on Express, so a
 * middleware of the app sets these fields: the Payload instance, the authenticated user, the
 * locale, the translation function and `payloadReq`, the Payload 3 `PayloadRequest` to pass
 * on to the Local API.
 */
export type PayloadRequest<U = any> = Request & {
  user: (U & User) | null
  locale?: string
  fallbackLocale?: string
  context: Record<string, unknown>
  payload: any
  payloadReq?: any
  t?: any
  i18n?: any
}

/**
 * The part of a request that access functions read. Payload 3 passes its own
 * `PayloadRequest` (headers as a Web `Headers` object); custom Express routes pass the
 * Express request (headers as a Node record).
 */
export type AccessRequest<U = any> = {
  user: (U & User) | null
  headers: HeadersLike
  [key: string]: any
}

export type AccessArgs<T = any, U = any> = {
  data?: T
  id?: number | string
  req: AccessRequest<U>
}

export const Operators = [
  'equals',
  'contains',
  'not_equals',
  'in',
  'all',
  'not_in',
  'exists',
  'greater_than',
  'greater_than_equal',
  'less_than',
  'less_than_equal',
  'like',
  'within',
  'intersects',
  'near',
] as const

export type Operator = (typeof Operators)[number]

export type WhereField = {
  [key in Operator]?: unknown
}

export type Where = {
  [key: string]: Where[] | WhereField
  // @ts-expect-error payload
  and?: Where[]
  // @ts-expect-error payload
  or?: Where[]
}

export type AccessResult = Where | boolean

export type Access<T = any, U = any> = (
  args: AccessArgs<T, U>,
) => AccessResult | Promise<AccessResult>

export type FieldAccess<T extends TypeWithID = any, P = any, U = any> = (args: {
  data?: Partial<T>
  doc?: T
  id?: number | string
  req: AccessRequest<U>
  siblingData?: Partial<P>
}) => Promise<boolean> | boolean
