import type { ISerializer } from "@ddd-ts/core";

import { Product } from "../domain/product";
import { ProductId } from "../domain/productId";

export class MongoProductSerializer implements ISerializer<Product> {
  serialize(value: Product) {
    return {
      version: 1,
      _id: value.id.serialize(),
      name: value.name,
      reward: value.reward,
      price: value.price,
      thumbnailUrl: value.thumbnailUrl,
    };
  }

  deserialize(value: ReturnType<typeof this.serialize>) {
    return new Product({
      id: ProductId.deserialize(value._id),
      name: value.name,
      reward: value.reward,
      price: value.price,
      thumbnailUrl: value.thumbnailUrl,
    });
  }
}
