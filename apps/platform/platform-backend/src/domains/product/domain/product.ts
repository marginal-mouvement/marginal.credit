import { Optional, Shape } from "@ddd-ts/shape";

import { ProductId } from "./productId";

export class Product extends Shape({
  id: ProductId,
  name: String,
  reward: Number,
  price: Number,
  thumbnailUrl: Optional(String),
}) {
  static create({
    name,
    price,
    thumbnailUrl,
    reward,
  }: {
    name: string;
    reward: number;
    price: number;
    thumbnailUrl?: string;
  }) {
    return new Product({
      id: ProductId.generate(),
      name,
      reward,
      price,
      thumbnailUrl,
    });
  }
}
