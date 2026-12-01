import { createServer } from "node:http";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = await realpath(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."));
const headersFile = await readFile(path.join(root, "_headers"), "utf8");
const headerRules = [];
let currentRule = null;
for (const line of headersFile.split(/\r?\n/)) {
  if (!line.trim() || line.trimStart().startsWith("#")) continue;
  if (!/^\s/.test(line)) {
    currentRule = { pattern: line.trim(), headers: {} };
    headerRules.push(currentRule);
    continue;
  }
  const header = line.trim().match(/^([^:]+):\s*(.*)$/);
  if (currentRule && header) currentRule.headers[header[1]] = header[2];
}
if (!headerRules.some((rule) => rule.pattern === "/")) {
  throw new Error("Could not read the root rules from _headers.");
}

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".md", "text/markdown; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".wasm", "application/wasm"],
  [".webmanifest", "application/manifest+json"],
]);

createServer(async (request, response) => {
  try {
    const requestUrl = new URL(request.url, "http://127.0.0.1:4173");
    let pathname = decodeURIComponent(requestUrl.pathname);
    if (pathname === "/") pathname = "/index.html";
    if (pathname === "/security") pathname = "/security.html";
    if (pathname === "/compatibility") pathname = "/compatibility.html";

    const filename = await realpath(path.join(root, pathname.replace(/^\/+/, "")));
    if (!filename.startsWith(root + path.sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    const body = await readFile(filename);
    const matchedRule = headerRules
      .filter(({ pattern }) =>
        pattern.endsWith("*")
          ? pathname.startsWith(pattern.slice(0, -1))
          : pathname === pattern,
      )
      .sort((left, right) => right.pattern.length - left.pattern.length)[0];
    response.writeHead(200, {
      ...(matchedRule?.headers || {}),
      "Content-Type": contentTypes.get(path.extname(filename)) || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
}).listen(4173, "127.0.0.1");
