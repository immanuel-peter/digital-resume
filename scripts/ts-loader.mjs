import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { URL, fileURLToPath, pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));

const EXTENSIONS = [".ts", ".tsx", ".mts", ".js", ".mjs"];

function resolveWithExtension(basePath) {
  if (existsSync(basePath) && !basePath.endsWith("/")) {
    return pathToFileURL(basePath).href;
  }
  for (const ext of EXTENSIONS) {
    if (existsSync(basePath + ext)) {
      return pathToFileURL(basePath + ext).href;
    }
  }
  for (const ext of EXTENSIONS) {
    const indexPath = resolve(basePath, `index${ext}`);
    if (existsSync(indexPath)) {
      return pathToFileURL(indexPath).href;
    }
  }
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "server-only") {
      return { url: "data:text/javascript,", shortCircuit: true };
    }

    if (specifier.startsWith("@/")) {
      const target = resolveWithExtension(resolve(ROOT, specifier.slice(2)));
      if (target) {
        return { url: target, shortCircuit: true };
      }
    }

    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentDir = resolve(fileURLToPath(context.parentURL), "..");
      const target = resolveWithExtension(resolve(parentDir, specifier));
      if (target) {
        return { url: target, shortCircuit: true };
      }
    }

    return nextResolve(specifier, context);
  },
});
