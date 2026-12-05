import type { Db } from "mongodb";
import type {
  IntentBus,
  MongoTransactionPerformer,
} from "@marginal.credit/backend-toolkit";
import { Environment } from "@marginal.credit/backend-toolkit";

import { MongoMediaStore } from "../infra/mongo.media.store";
import { CreateUploadCommandHandler } from "../application/commands/createUpload.command";
import { LocalFileStorage } from "../infra/local.fileStorage";
import { WriteUploadContentCommandHandler } from "../application/commands/writeUploadContent.command";

export function bootMedia(
  db: Db,
  intentBus: IntentBus,
  transactionPerformer: MongoTransactionPerformer,
) {
  const mediaStore = new MongoMediaStore(db);
  const fileStorage = new LocalFileStorage(
    Environment.get("UPLOAD_PATH"),
    Environment.get("UPLOAD_BASE_URL"),
  );

  intentBus.register(new CreateUploadCommandHandler(mediaStore));

  intentBus.register(
    new WriteUploadContentCommandHandler(
      mediaStore,
      fileStorage,
      transactionPerformer,
    ),
  );
}
