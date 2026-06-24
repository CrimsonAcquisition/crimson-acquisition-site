import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve(process.argv[2] || "out");
const preferredPort = Number(process.argv[3] || process.env.PORT || 3000);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
};

function resolvePath(url) {
  const pathname = decodeURIComponent(new URL(url, "http://localhost").pathname);
  const candidate = normalize(join(root, pathname));

  if (!candidate.startsWith(root + sep) && candidate !== root) {
    return null;
  }

  if (existsSync(candidate) && statSync(candidate).isFile()) {
    return candidate;
  }

  const indexFile = join(candidate, "index.html");
  if (existsSync(indexFile)) {
    return indexFile;
  }

  const htmlFile = `${candidate}.html`;
  if (existsSync(htmlFile)) {
    return htmlFile;
  }

  return join(root, "404.html");
}

const server = createServer((req, res) => {
  const filePath = resolvePath(req.url || "/");

  if (!filePath || !existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  const status = filePath.endsWith("404.html") && req.url !== "/404.html" ? 404 : 200;
  res.writeHead(status, {
    "Content-Type": contentTypes[extname(filePath)] || "application/octet-stream",
  });
  createReadStream(filePath).pipe(res);
});

function listen(port, attemptsLeft = 10) {
  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && attemptsLeft > 0) {
      listen(port + 1, attemptsLeft - 1);
      return;
    }

    console.error(`Could not start preview server on 127.0.0.1:${port}.`);
    console.error(error.message);
    console.error("You can still deploy the static files in the out/ folder.");
    process.exit(1);
  });

  server.listen(port, "127.0.0.1", () => {
    console.log(`Preview ready: http://127.0.0.1:${port}`);
  });
}

listen(preferredPort);
