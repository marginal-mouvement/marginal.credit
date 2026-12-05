import type { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createWriteStream } from "node:fs";
import { unlink } from "node:fs/promises";

import type { FileStorage } from "../application/fileStorage";
import type { MediaId } from "../domain/mediaId";

export class LocalFileStorage implements FileStorage {
  constructor(
    private readonly uploadPath: string,
    private readonly uploadBaseUrl: string,
  ) {}

  async upload(mediaId: MediaId, extension: string, content: Readable) {
    const path = `${this.uploadPath}/${mediaId.serialize()}.${extension}`;
    await pipeline(content, createWriteStream(path));
    return `${this.uploadBaseUrl}/${mediaId.serialize()}.${extension}`;
  }

  delete(mediaId: MediaId, extension: string) {
    return unlink(`${this.uploadPath}/${mediaId.serialize()}/${extension}`);
  }
}
