import { z } from "zod";

export const SimpleProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  reward: z.number().positive(),
  price: z.number().positive(),
  thumbnailUrl: z.url().optional(),
});
