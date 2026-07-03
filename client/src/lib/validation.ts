import { ZodError } from 'zod'

export function parseZodError(error: unknown): string {
  if (error instanceof ZodError) {
    return error.errors.map((e) => e.message).join('; ')
  }
  return 'Invalid data'
}
