import { z } from 'zod'

export const ExampleSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1)
})

export type Example = z.infer<typeof ExampleSchema>
