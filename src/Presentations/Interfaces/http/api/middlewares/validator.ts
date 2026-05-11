import type { Context, Next } from "hono";
import { z } from "zod";
import InvariantError from "../../../../../Commons/Exceptions/InvariantError";

export default function validator(zodSchema: z.ZodType) {
  return async function (c: Context, next: Next) {
    let body: unknown;
    const contentType = c.req.header("Content-Type") ?? "";

    if (contentType.includes("application/json")) {
      body = await c.req.json();
    } else if (contentType.includes("multipart/form-data")) {
      body = await c.req.parseBody();
    } else {
      throw new InvariantError("Unsupported content type");
    }

    const validation = zodSchema.safeParse(body);

    if (!validation.success) {
      const errorMessage = validation.error.issues
        .map((e) => e.message)
        .join(", ");
      throw new InvariantError(`Validasi gagal: ${errorMessage}`);
    }

    c.set("form", validation.data);
    await next();
  };
}
