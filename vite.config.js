import { existsSync } from "node:fs"
import { fileURLToPath, URL } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"

const resolve = (path) => fileURLToPath(new URL(path, import.meta.url))

// Vercel runs api/*.js in production. This serves the same files during `npm run dev`.
const devApi = () => ({
  name: "dev-api",
  apply: "serve",
  configureServer(server) {
    // Server-only secrets go to process.env, never to the browser bundle.
    Object.assign(process.env, loadEnv(server.config.mode, resolve("."), ""))

    server.middlewares.use("/api", async (req, res, next) => {
      const url = new URL(req.originalUrl, `http://${req.headers.host}`)
      const file = resolve(`.${url.pathname}.js`)
      if (!/^\/api\/[a-z-]+$/.test(url.pathname) || !existsSync(file)) return next()

      try {
        const handler = (await server.ssrLoadModule(file))[req.method]
        if (!handler) return res.writeHead(405).end()

        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        const response = await handler(
          new Request(url, {
            method: req.method,
            headers: req.headers,
            body: chunks.length ? Buffer.concat(chunks) : undefined,
          })
        )
        res.writeHead(response.status, Object.fromEntries(response.headers))
        res.end(Buffer.from(await response.arrayBuffer()))
      } catch (error) {
        next(error)
      }
    })
  },
})

export default defineConfig({
  plugins: [react(), devApi()],
  resolve: {
    alias: {
      "@": resolve("./src"),
    },
  },
})
