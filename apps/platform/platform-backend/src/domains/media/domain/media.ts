import { Optional, Shape } from "@ddd-ts/shape";

import { MediaId } from "./mediaId";
import { Filename } from "./filename";

export class Media extends Shape({
  id: MediaId,
  url: Optional(String),
  filename: Filename,
  name: String,
}) {
  static create({ name, filename }: { name: string; filename: Filename }) {
    return new Media({
      id: MediaId.generate(),
      url: undefined,
      name,
      filename,
    });
  }

  hasUrl() {
    return this.url !== undefined;
  }

  setUrl(url: string) {
    this.url = url;
  }
}
