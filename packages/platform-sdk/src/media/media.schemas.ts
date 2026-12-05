import { z } from "zod";

export const SimpleMediaSchema = z.object({
  id: z.string(),
  name: z.string(),
  filename: z.string(),
  url: z.url().optional(),
});
