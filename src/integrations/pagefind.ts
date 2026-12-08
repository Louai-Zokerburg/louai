import type { AstroIntegration } from "astro";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { close, createIndex } from "pagefind";

export function pagefind(): AstroIntegration {
  let outDir = "";

  return {
    name: "pagefind",
    hooks: {
      "astro:config:done": ({ config }) => {
        outDir = fileURLToPath(config.outDir);
      },
      "astro:server:setup": ({ server }) => {
        server.middlewares.use("/pagefind", (req, res, next) => {
          const root = path.join(outDir, "pagefind");
          const file = path.join(root, (req.url ?? "/").split("?")[0]);
          if (
            !file.startsWith(root) ||
            !existsSync(file) ||
            !statSync(file).isFile()
          ) {
            next();
            return;
          }
          res.setHeader("Content-Type", contentTypeOf(file));
          createReadStream(file).pipe(res);
        });
      },
      "astro:build:done": async ({ dir, logger }) => {
        const siteDir = fileURLToPath(dir);
        const { index, errors } = await createIndex({});
        if (!index) throw new Error(errors.join("\n"));

        const added = await index.addDirectory({ path: siteDir });
        await index.writeFiles({ outputPath: path.join(siteDir, "pagefind") });
        await close();
        logger.info(`search index: ${added.page_count} pages`);
      },
    },
  };
}

function contentTypeOf(file: string): string {
  const types: Record<string, string> = {
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".wasm": "application/wasm",
  };
  return types[path.extname(file)] ?? "application/octet-stream";
}
