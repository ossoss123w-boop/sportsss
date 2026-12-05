import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { CORS_HEADERS, proxyFetch, rewriteM3u8Manifest } from "./server/proxy-core.js";

function cloudflareApiDevPlugin() {
  return {
    name: "cloudflare-api-dev-plugin",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith("/api/")) {
          return next();
        }

        if (req.method === "OPTIONS") {
          res.writeHead(204, CORS_HEADERS);
          return res.end();
        }

        try {
          const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost:5173"}`);
          const targetUrl = reqUrl.searchParams.get("url");
          const referer = reqUrl.searchParams.get("ref") || "";

          if (!targetUrl) {
            res.writeHead(400, {
              ...CORS_HEADERS,
              "Content-Type": "application/json; charset=utf-8",
            });
            return res.end(JSON.stringify({ error: "Falta parámetro ?url=" }));
          }

          if (reqUrl.pathname === "/api/proxy") {
            const upstream = await proxyFetch(targetUrl, referer);
            const buf = Buffer.from(await upstream.arrayBuffer());
            const contentType = upstream.headers.get("content-type") || "application/octet-stream";
            res.writeHead(upstream.status, {
              ...CORS_HEADERS,
              "Content-Type": contentType,
              "Cache-Control": "no-store",
            });
            return res.end(buf);
          }

          if (reqUrl.pathname === "/api/hls") {
            const upstream = await proxyFetch(targetUrl, referer);
            if (!upstream.ok) {
              res.writeHead(upstream.status, {
                ...CORS_HEADERS,
                "Content-Type": "text/plain; charset=utf-8",
              });
              return res.end(`Upstream HLS error ${upstream.status}`);
            }
            const effectiveUrl = upstream.url || targetUrl;
            const manifest = await upstream.text();
            const rewritten = rewriteM3u8Manifest(manifest, effectiveUrl, referer, reqUrl.origin);
            res.writeHead(200, {
              ...CORS_HEADERS,
              "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
              "Cache-Control": "no-store",
            });
            return res.end(rewritten);
          }

          res.writeHead(404, {
            ...CORS_HEADERS,
            "Content-Type": "application/json; charset=utf-8",
          });
          res.end(JSON.stringify({ error: "Ruta API no encontrada" }));
        } catch (err) {
          res.writeHead(502, {
            ...CORS_HEADERS,
            "Content-Type": "application/json; charset=utf-8",
          });
          res.end(JSON.stringify({ error: err instanceof Error ? err.message : "Proxy error" }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), cloudflareApiDevPlugin()],
});
