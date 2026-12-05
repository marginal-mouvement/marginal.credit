import { buildWithEsBuild, execute } from "@marginal.credit/utils";

import packageJson from "../../../package.json";

async function build() {
  const buildDest = "./dist";

  await buildWithEsBuild({
    packageJson,
    entryPoint: "./src/server.ts",
    external: [],
    outfile: `${buildDest}/app.js`,
  });
}

execute(build);
