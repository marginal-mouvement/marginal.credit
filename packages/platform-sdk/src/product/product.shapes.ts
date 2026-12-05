import type { z } from "zod";

import type { SimpleProductSchema } from "./product.schemas";

export type SimpleProduct = z.infer<typeof SimpleProductSchema>;
