import { Command, CommandHandler } from "@marginal.credit/backend-toolkit";

import { Product } from "../../domain/product";
import type { Actor } from "../../../auth/domain/actor";
import type { ProductStore } from "../product.store";

export class CreateProductCommand extends Command<Product> {
  constructor(
    readonly payload: {
      actor: Actor;
      name: string;
      price: number;
      reward: number;
      thumbnailUrl?: string;
    },
  ) {
    super();
  }
}

export class CreateProductCommandHandler extends CommandHandler(
  CreateProductCommand,
) {
  constructor(private readonly productStore: ProductStore) {
    super();
  }

  async execute(command: CreateProductCommand) {
    const { actor, name, price, reward, thumbnailUrl } = command.payload;

    actor.ensureIsAtLeastStation();

    const product = Product.create({
      name,
      price,
      reward,
      thumbnailUrl,
    });

    await this.productStore.save(product);

    return product;
  }
}
