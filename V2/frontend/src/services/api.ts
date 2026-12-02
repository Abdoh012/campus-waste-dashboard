import { apiErrorSchema } from "@green-campus/shared";
import { env } from "@/config/env";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

// Base client for the backend REST API: it never lets an unvalidated payload through.
export async function apiGet<T>(path: string, parse: (payload: unknown) => T): Promise<T> {
  const response = await fetch(`${env.NEXT_PUBLIC_API_URL}${path}`, {
    headers: { Accept: "application/json" },
  });

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const parsedError = apiErrorSchema.safeParse(payload);
    if (parsedError.success) {
      throw new ApiError(parsedError.data.error.message, response.status, parsedError.data.error.code);
    }
    throw new ApiError("Unexpected response from the server.", response.status, "INVALID_ERROR_RESPONSE");
  }

  return parse(payload);
}
