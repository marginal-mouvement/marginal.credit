import { Contract } from "@marginal.credit/sdk-toolkit";
import { z } from "zod";

import { SimpleProductSchema } from "./product.schemas";

export const ProductApi = {
  Create: Contract.forReturningCommand({
    path: "/product/create",
    bodySchema: z.object({
      name: z.string(),
      thumbnailUrl: z.url().optional(),
      reward: z.number().positive(),
      price: z.number().positive(),
    }),
    outputSchema: SimpleProductSchema,
    withAuth: true,
  }),

  AllProducts: Contract.forSimpleQuery({
    path: "/product/all",
    outputSchema: z.object({ products: z.array(SimpleProductSchema) }),
    withAuth: true,
  }),
} as const;
