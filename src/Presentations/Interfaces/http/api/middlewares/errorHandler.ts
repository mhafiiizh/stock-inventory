import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import ClientError from "../../../../../Commons/Exceptions/ClientError";
import type { ContentfulStatusCode } from "hono/utils/http-status";

const errorHandler = async (err: Error, c: Context) => {
  let statusCode: ContentfulStatusCode = 500;
  let message = "Internal server error";
  const status = "error";

  console.error(err);

  if (err instanceof ClientError) {
    statusCode = err.statusCode as ContentfulStatusCode;
    message = err.message;
  } else if (err instanceof HTTPException) {
    statusCode = err.status;
    message = err.message;
  }

  return c.json(
    {
      status,
      message,
    },
    statusCode,
  );
};

export default errorHandler;
