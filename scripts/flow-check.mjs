import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distRoot = join(siteRoot, "dist");

if (!existsSync(distRoot)) {
  console.error("Built site not found. Run `pnpm run build` first.");
  process.exit(1);
}

const requiredRoutes = [
  "/",
  "/about",
  "/assessment",
  "/blog",
  "/build-it",
  "/case-studies",
  "/courses",
  "/enter-the-dungeon",
  "/keep-it",
  "/learn-it",
  "/not-live",
  "/pricing",
  "/support",
  "/start",
  "/404",
];
const localizedLocales = ["en-US", "es-MX", "es-ES", "fr", "fr-CA"];
const localizedRoutes = [
  "/", "/about", "/assessment", "/blog", "/build-it", "/case-studies",
  "/changelog", "/contact", "/courses", "/enter-the-dungeon", "/keep-it",
  "/learn-it", "/not-live", "/pricing", "/start", "/support",
];
const missingRoutes = [];
const htmlFiles = [];
const violations = [];

for (const locale of localizedLocales) {
  for (const route of localizedRoutes) {
    const full = `/${locale}${route === "/" ? "" : route}`;
    if (!existsSync(routeOutput(full))) {
      missingRoutes.push(full);
    }
  }
}

function routeOutput(route) {
  const pathname = route.replace(/\/+$/, "") || "/";
  if (pathname === "/") return join(distRoot, "index.html");
  if (pathname === "/404") return join(distRoot, "404.html");
  return join(distRoot, pathname.slice(1), "index.html");
}

function visitHtml(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      visitHtml(path);
    } else if (entry.isFile() && path.endsWith(".html")) {
      htmlFiles.push(path);
    }
  }
}

function decodeVisibleEntities(text) {
  const named = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: '"',
  };

  return text
    .replace(/&([a-z]+);/gi, (match, name) => named[name.toLowerCase()] ?? match)
    .replace(/&#(\d+);/g, (_match, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_match, code) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    );
}

function visibleText(html) {
  return decodeVisibleEntities(
    html
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(
        /<([a-z][\w:-]*)\b(?=[^>]*\baria-hidden=(["'])true\2)[^>]*>[^<]*<\/\1>/gi,
        " ",
      )
      .replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/https?:\/\/\S+/gi, " ")
      .replace(/\s+/g, " "),
  );
}

for (const route of requiredRoutes) {
  if (!existsSync(routeOutput(route))) {
    missingRoutes.push(route);
  }
}

visitHtml(distRoot);

for (const htmlPath of htmlFiles) {
  const relativePath = relative(distRoot, htmlPath).split(sep).join("/");
  const text = visibleText(readFileSync(htmlPath, "utf8"));

  if (text.includes("&")) {
    violations.push(`${relativePath}: visible ampersand`);
  }
  if (/\s-\s/.test(text)) {
    violations.push(`${relativePath}: decorative hyphen separator`);
  }
  if (/[—–]/.test(text)) {
    violations.push(`${relativePath}: em dash or en dash`);
  }
  if (/\b(?:AI|AFK)\b/i.test(text) || /\bSTART\b/.test(text)) {
    violations.push(`${relativePath}: prohibited brand term`);
  }
  const bannedPhrases = [
    /\billustrative\b/i,
    /\bexample\b/i,
    /\bsample scenario\b/i,
    /\bnot verified\b/i,
    /\bnot reported\b/i,
    /\bcoming soon\b/i,
    /\breview pending\b/i,
    /\bbeing prepared\b/i,
    /\bin the works\b/i,
    /\bhub\b/i,
  ];
  for (const pattern of bannedPhrases) {
    if (pattern.test(text)) {
      violations.push(`${relativePath}: banned phrase (${pattern.source})`);
    }
  }
  const isLocalized = localizedLocales.some((locale) =>
    relativePath === `${locale.slice(1)}/index.html` ||
    relativePath.startsWith(`${locale.slice(1)}/`),
  );
  if (!isLocalized) {
    const personalTerms = [
      ...text.matchAll(/\b(?:I|me|my)\b/gi),
    ].slice(0, 3);
    if (personalTerms.length > 0) {
      violations.push(
        `${relativePath}: first-person singular copy (${personalTerms
          .map((match) =>
            text.slice(Math.max(0, match.index - 35), match.index + match[0].length + 35),
          )
          .join(" | ")})`,
      );
    }
  }
}

if (missingRoutes.length > 0 || violations.length > 0) {
  console.error("Flow check failed:");
  for (const route of missingRoutes) {
    console.error(`- Missing built route: ${route}`);
  }
  for (const violation of violations) {
    console.error(`- ${violation}`);
  }
  process.exit(1);
}

console.log(
  `Flow check passed (${requiredRoutes.length} routes, ${htmlFiles.length} pages, visible-copy rules).`,
);
