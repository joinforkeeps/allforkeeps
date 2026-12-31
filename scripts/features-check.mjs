import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const registryPath = resolve(siteRoot, "docs/FEATURES.md");

if (!existsSync(registryPath)) {
  console.error(`Feature registry not found: ${registryPath}`);
  process.exit(1);
}

const registry = readFileSync(registryPath, "utf8");
const evidence = [...registry.matchAll(/`(file|route|marker|config):([^`]+)`/g)];
const missing = [];

function routeFile(route) {
  const pathname = route.replace(/\/+$/, "") || "/";

  if (pathname === "/") {
    return resolve(siteRoot, "src/pages/index.astro");
  }

  if (pathname === "/404") {
    return resolve(siteRoot, "src/pages/404.astro");
  }

  const pagePath = pathname.replace(/^\/+/, "");
  const flatPage = resolve(siteRoot, `src/pages/${pagePath}.astro`);
  const indexPage = resolve(siteRoot, `src/pages/${pagePath}/index.astro`);

  return existsSync(flatPage) ? flatPage : indexPage;
}

function hasConfigKey(source, key) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escapedKey}\\s*(?::|=)`).test(source);
}

for (const [, kind, value] of evidence) {
  if (kind === "file") {
    if (!existsSync(resolve(siteRoot, value))) {
      missing.push(`Missing file: ${value}`);
    }
    continue;
  }

  if (kind === "route") {
    if (!existsSync(routeFile(value))) {
      missing.push(`Missing route source: ${value}`);
    }
    continue;
  }

  const separator = value.indexOf("#");
  if (separator < 1) {
    missing.push(`Malformed ${kind} evidence: ${value}`);
    continue;
  }

  const relativePath = value.slice(0, separator);
  const requiredText = value.slice(separator + 1);
  const sourcePath = resolve(siteRoot, relativePath);

  if (!existsSync(sourcePath)) {
    missing.push(`Missing ${kind} source: ${relativePath}`);
    continue;
  }

  const source = readFileSync(sourcePath, "utf8");
  const found =
    kind === "marker"
      ? source.includes(requiredText)
      : hasConfigKey(source, requiredText);

  if (!found) {
    missing.push(
      kind === "marker"
        ? `Missing marker in ${relativePath}: ${requiredText}`
        : `Missing config key in ${relativePath}: ${requiredText}`,
    );
  }
}

if (missing.length > 0) {
  console.error("Feature registry check failed:");
  for (const item of missing) {
    console.error(`- ${item}`);
  }
  process.exit(1);
}

console.log(`Feature registry check passed (${evidence.length} evidence checks).`);
