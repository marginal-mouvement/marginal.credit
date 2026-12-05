import type { Store } from "@marginal.credit/backend-toolkit";

import type { Product } from "../domain/product";

export interface ProductStore extends Store<Product> {
  loadAll(): Promise<Product[]>;
}
