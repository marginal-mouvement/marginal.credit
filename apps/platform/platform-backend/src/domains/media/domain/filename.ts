import { Primitive } from "@ddd-ts/shape";

export class Filename extends Primitive(String) {
  getExtension() {
    return this.value.split(".").at(-1) ?? "";
  }
}
