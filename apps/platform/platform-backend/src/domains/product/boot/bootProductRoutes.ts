import type {
  HonoRouter,
  InMemoryIntentBus,
} from "@marginal.credit/backend-toolkit";
import { ProductApi } from "@marginal.credit/platform-sdk";

import type { Actor } from "../../auth/domain/actor";
import { HttpProductSerializer } from "../infra/http.product.serializer";
import { CreateProductCommand } from "../application/commands/createProduct.command";
import { AllProductsQuery } from "../application/queries/allProducts.query";

export function bootProductRoutes(
  router: HonoRouter<Actor>,
  intentBus: InMemoryIntentBus,
) {
  const productPresenter = new HttpProductSerializer();

  router.routeWithAuth(ProductApi.Create, async (payload, actor) => {
    const product = await intentBus.handle(
      new CreateProductCommand({
        actor,
        name: payload.name,
        reward: payload.reward,
        price: payload.price,
        thumbnailUrl: payload.thumbnailUrl,
      }),
    );

    return productPresenter.serializeProduct(product);
  });

  router.routeWithAuth(ProductApi.AllProducts, async (_, actor) => {
    const products = await intentBus.handle(new AllProductsQuery({ actor }));

    return productPresenter.serializeProducts(products);
  });
}
