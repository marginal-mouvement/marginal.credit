import type { Readable } from "node:stream";

import type { MediaId } from "../domain/mediaId";

export interface FileStorage {
  upload(mediaId: MediaId, extension: string, file: Readable): Promise<string>;
  delete(mediaId: MediaId, extension: string): Promise<void>;
}
