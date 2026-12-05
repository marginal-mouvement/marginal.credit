import { MongoStore } from "@marginal.credit/backend-toolkit";
import type { Db } from "mongodb";

import { MongoMediaSerializer } from "./mongo.media.serializer";

import type { Media } from "../domain/media";
import type { MediaStore } from "../application/media.store";

export class MongoMediaStore extends MongoStore<Media> implements MediaStore {
  constructor(db: Db) {
    super(db, "media", new MongoMediaSerializer());
  }

  loadAll() {
    return this.find();
  }
}
