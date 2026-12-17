import type { IncomingHttpHeaders } from 'http'

/**
 * Request headers as Payload 3 passes them to access functions and hooks (a Web `Headers`
 * object), or as Express and Payload 2 pass them (a Node `IncomingHttpHeaders` record).
 */
export type HeadersLike =
  | Headers
  | IncomingHttpHeaders
  | Record<string, string | string[] | undefined>

const isWebHeaders = (headers: unknown): headers is Headers =>
  typeof (headers as Headers | undefined)?.get === 'function'

/** Reads one header from either shape. Repeated Node headers are joined with `, `. */
export const getHeader = (
  headers: HeadersLike | null | undefined,
  name: string,
): string | undefined => {
  if (!headers) {
    return undefined
  }

  if (isWebHeaders(headers)) {
    return headers.get(name) ?? undefined
  }

  const value = (headers as IncomingHttpHeaders)[name.toLowerCase()]
  return Array.isArray(value) ? value.join(', ') : value
}
