import type { ISerializer } from "@ddd-ts/core";

import { Media } from "../domain/media";
import { MediaId } from "../domain/mediaId";
import { Filename } from "../domain/filename";

export class MongoMediaSerializer implements ISerializer<Media> {
  serialize(value: Media) {
    return {
      version: 1,
      _id: value.id.serialize(),
      name: value.name,
      filename: value.filename.serialize(),
      url: value.url,
    };
  }

  deserialize(value: ReturnType<typeof this.serialize>) {
    return new Media({
      id: MediaId.deserialize(value._id),
      filename: Filename.deserialize(value.filename),
      name: value.name,
      url: value.url,
    });
  }
}
