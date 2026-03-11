/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Hono } from '../../hono'

// NextHandlerContext supports both Next.js 14 (sync params) and Next.js 15+ (async params)
export type NextHandlerContext = {
  params?: Record<string, string | string[]> | Promise<Record<string, string | string[]>>
}

export const handle =
  (app: Hono<any, any, any>) =>
  (req: Request, _ctx?: NextHandlerContext): Response | Promise<Response> => {
    return app.fetch(req)
  }
