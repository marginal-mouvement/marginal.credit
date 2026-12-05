import { buildWithEsBuild, execute } from "../../../../../../packages/utils";
import packageJson from "../../../package.json";

const EXTERNAL_DEPS = [
  "@tockawa/nfc-pcsc",
  "hono",
  "@hono/node-server",
] as const;

async function build() {
  const buildDest = "./dist";

  await buildWithEsBuild({
    packageJson,
    entryPoint: "./src/server.ts",
    external: EXTERNAL_DEPS,
    outfile: `${buildDest}/app.js`,
  });
}

execute(build);
