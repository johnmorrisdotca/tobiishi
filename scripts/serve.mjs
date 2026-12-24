import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve } from "node:path";
import process from "node:process";

const port = Number(process.env.PORT);
if (!Number.isInteger(port) || port < 8925 || port > 8949) {
  throw new Error("Set PORT to a free port in the range 8925 to 8949. Use 8925 for the main checkout.");
}

const root = resolve("site");
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const file = resolve(root, `.${path.endsWith("/") ? `${path}index.html` : path}`);
    if (!file.startsWith(`${root}/`)) throw Error();
    res.setHeader(
      "Content-Type",
      { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" }[extname(file)] ??
        "application/octet-stream",
    );
    res.end(await readFile(file));
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`Tobiishi: http://127.0.0.1:${port}`));
