import "dotenv/config";
import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import router from "../Presentations/Interfaces/http/api/route";
import errorHandler from "../Presentations/Interfaces/http/api/middlewares/errorHandler";

export const app = new Hono();
app.use("*", cors());
app.use("*", logger());

app.get("/", (c) => {
  return c.json({ message: "Stock Inventory API running.." });
});

app.onError(errorHandler);

app.route("/api/v1", router);

const PORT = process.env.PORT || 3000;

serve({
  fetch: app.fetch,
  port: Number(PORT),
});

console.log(`🚀 Server is running on port ${PORT}`);
