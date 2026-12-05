import type { SimpleProduct } from "@marginal.credit/platform-sdk";

import type { Product } from "../domain/product";

export class HttpProductSerializer {
  serializeProduct(product: Product) {
    return {
      id: product.id.serialize(),
      name: product.name,
      price: product.price,
      reward: product.reward,
      thumbnailUrl: product.thumbnailUrl,
    } satisfies SimpleProduct;
  }

  serializeProducts(products: Product[]) {
    return { products: products.map(this.serializeProduct) };
  }
}
