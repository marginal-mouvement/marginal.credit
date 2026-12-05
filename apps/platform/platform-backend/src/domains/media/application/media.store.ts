import type { Store } from "@marginal.credit/backend-toolkit";

import type { Media } from "../domain/media";

export interface MediaStore extends Store<Media> {
  loadAll(): Promise<Media[]>;
}
