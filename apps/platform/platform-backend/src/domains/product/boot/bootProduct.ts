import type { InMemoryIntentBus } from "@marginal.credit/backend-toolkit";
import type { Db } from "mongodb";

import { MongoProductStore } from "../infra/mongo.product.store";
import { CreateProductCommandHandler } from "../application/commands/createProduct.command";
import { AllProductsQueryHandler } from "../application/queries/allProducts.query";

export function bootProduct(db: Db, intentBus: InMemoryIntentBus) {
  const productStore = new MongoProductStore(db);

  intentBus.register(new CreateProductCommandHandler(productStore));

  intentBus.register(new AllProductsQueryHandler(productStore));
}
