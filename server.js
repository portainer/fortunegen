const http = require("http");
const fs = require("fs");
const path = require("path");
const { getFortune } = require("./fortunes");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

function serveStatic(res, filename) {
  const filePath = path.join(PUBLIC_DIR, filename);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": CONTENT_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  if (pathname === "/healthz") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (pathname === "/api/fortune") {
    try {
      const fortune = getFortune();
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(fortune));
    } catch (err) {
      console.error(`Failed to generate fortune: ${err.stack}`);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Failed to generate fortune" }));
    }
    return;
  }

  if (pathname === "/") {
    serveStatic(res, "index.html");
    return;
  }

  serveStatic(res, pathname.replace(/^\//, ""));
});

server.listen(PORT, () => {
  console.log(`fortunegen listening on port ${PORT}`);
});
