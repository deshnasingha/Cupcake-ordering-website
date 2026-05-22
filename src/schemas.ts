import { z } from 'zod'

const customerSchema = z.object({
    id: z.number().optional(),
    first_name: z.string(),
    last_name: z.string(),
    num_chocolate: z.number(),
    num_vanilla: z.number(),
    num_strawberry: z.number(),
})


export type Customer = z.infer<typeof customerSchema>

export default customerSchema