import { Logger } from "@marginal.credit/backend-toolkit";

export function execute(fn: () => Promise<void>) {
  const logger = new Logger(fn.name);
  fn()
    .catch((error) => {
      logger.error(error);
      process.exit(1);
    })
    .then(() => {
      logger.log("Executed successfully.");
      process.exit(0);
    });
}
