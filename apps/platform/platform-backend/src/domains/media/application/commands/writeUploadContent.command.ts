import type { TransactionPerformer } from "@marginal.credit/backend-toolkit";
import {
  ApplicationError,
  Command,
  CommandHandler,
} from "@marginal.credit/backend-toolkit";

import type { Readable } from "node:stream";

import type { Actor } from "../../../auth/domain/actor";
import type { MediaId } from "../../domain/mediaId";
import type { MediaStore } from "../media.store";
import type { FileStorage } from "../fileStorage";
import type { Media } from "../../domain/media";

export class WriteUploadContentCommand extends Command<Media> {
  constructor(
    readonly payload: {
      actor: Actor;
      mediaId: MediaId;
      file: Readable;
    },
  ) {
    super();
  }
}

export class WriteUploadContentCommandHandler extends CommandHandler(
  WriteUploadContentCommand,
) {
  constructor(
    private readonly mediaStore: MediaStore,
    private readonly fileStorage: FileStorage,
    private readonly transactionPerformer: TransactionPerformer,
  ) {
    super();
  }

  async execute(command: WriteUploadContentCommand) {
    const { actor, file, mediaId } = command.payload;

    actor.ensureIsAtLeastStation();

    return await this.transactionPerformer.perform(async (transaction) => {
      const media = await this.mediaStore.load(mediaId, transaction);

      if (!media) {
        throw ApplicationError.notFound("Media", mediaId);
      }

      if (media.hasUrl()) {
        throw ApplicationError.conflict(
          `Media ${mediaId} has already been uploaded`,
        );
      }

      const extension = media.filename.getExtension();

      const url = await this.fileStorage.upload(mediaId, extension, file);

      media.setUrl(url);

      await this.mediaStore.save(media, transaction);

      return media;
    });
  }
}
