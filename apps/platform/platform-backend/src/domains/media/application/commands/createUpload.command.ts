import { Command, CommandHandler } from "@marginal.credit/backend-toolkit";

import type { MediaId } from "../../domain/mediaId";
import type { MediaStore } from "../media.store";
import type { Actor } from "../../../auth/domain/actor";
import { Media } from "../../domain/media";

export class CreateUploadCommand extends Command<{ id: MediaId }> {
  constructor(
    readonly payload: {
      actor: Actor;
      name: string;
    },
  ) {
    super();
  }
}

export class CreateUploadCommandHandler extends CommandHandler(
  CreateUploadCommand,
) {
  constructor(private readonly mediaStore: MediaStore) {
    super();
  }

  async execute(command: CreateUploadCommand) {
    const { actor, name } = command.payload;

    actor.ensureIsAtLeastStation();

    const media = Media.create(name as any);

    await this.mediaStore.save(media);

    return { id: media.id };
  }
}
