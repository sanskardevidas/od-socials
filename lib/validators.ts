import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  company: z.string().max(120).optional().or(z.literal('')),
  message: z.string().min(5).max(2000),
})

export type ContactInput = z.infer<typeof contactSchema>
