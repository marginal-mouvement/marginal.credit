import { MongoStore } from "@marginal.credit/backend-toolkit";
import type { Db } from "mongodb";

import { MongoProductSerializer } from "./mongo.product.serializer";

import type { ProductStore } from "../application/product.store";
import type { Product } from "../domain/product";

export class MongoProductStore
  extends MongoStore<Product>
  implements ProductStore
{
  constructor(db: Db) {
    super(db, "product", new MongoProductSerializer());
  }

  loadAll() {
    return this.find();
  }
}
