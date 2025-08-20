import type { NextRequest } from "next/server";

/**
 * Returns the base URL for the backend API (including protocol and port).
 *
 * Environment variables used:
 * - API_BASE_URL: production/remote backend URL (used when request host is not local)
 * - LOCAL_API_BASE_URL: local backend URL used when request host is localhost
 *
 * preferHttps controls the remote scheme only (local is always http).
 */
export function getApiBaseUrl(request: NextRequest): string {
  const hostHeader = request.headers.get("x-forwarded-host") || request.headers.get("host") || "";
  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(hostHeader);

  if (isLocal) {
    // Allow overriding the local URL via env for convenience in development
    return process.env.LOCAL_API_BASE_URL || "http://127.0.0.1:9000";
  }

  // Use the production API base URL from env when available
  return process.env.API_BASE_URL || "http://qorey.webredirect.org:9000";
}
