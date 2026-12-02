import type { FastifyInstance } from "fastify";
import { apiErrorSchema } from "@green-campus/shared";

export class HttpError extends Error {
  constructor(
    readonly statusCode: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export function registerErrorHandler(app: FastifyInstance): void {
  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof HttpError) {
      return reply
        .status(error.statusCode)
        .send(apiErrorSchema.parse({ error: { code: error.code, message: error.message } }));
    }

    app.log.error(error);
    return reply
      .status(500)
      .send(apiErrorSchema.parse({ error: { code: "INTERNAL_ERROR", message: "Unexpected server error" } }));
  });
}
