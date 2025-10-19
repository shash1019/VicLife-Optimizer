import Fastify from "fastify";
import cors from "@fastify/cors";

const server = Fastify({ logger: true });

// routes
server.get("/health", async () => ({
  ok: true,
  service: "api",
  ts: new Date().toISOString(),
}));

async function start() {
  // register plugins
  await server.register(cors, { origin: true });

  const port = Number(process.env.PORT || 8080);
  await server.listen({ port, host: "0.0.0.0" });

  server.log.info(`API listening on http://0.0.0.0:${port}`);
}

start().catch((err) => {
  server.log.error(err);
  process.exit(1);
});
