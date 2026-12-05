import type { z } from "zod";

import type { SimpleMediaSchema } from "./media.schemas";

export type SimpleMedia = z.infer<typeof SimpleMediaSchema>;
