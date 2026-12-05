import { Query, QueryHandler } from "@marginal.credit/backend-toolkit";

import type { Product } from "../../domain/product";
import type { Actor } from "../../../auth/domain/actor";
import type { ProductStore } from "../product.store";

export class AllProductsQuery extends Query<Product[]> {
  constructor(
    readonly payload: {
      actor: Actor;
    },
  ) {
    super();
  }
}

export class AllProductsQueryHandler extends QueryHandler(AllProductsQuery) {
  constructor(private readonly productStore: ProductStore) {
    super();
  }

  async execute() {
    return await this.productStore.loadAll();
  }
}
