import type { Store, UserId } from "@marginal.credit/backend-toolkit";

import type { Transfer } from "../domain/transfer";

export interface TransferStore extends Store<Transfer> {
  loadAllForUser(userId: UserId): Promise<Transfer[]>;
}
