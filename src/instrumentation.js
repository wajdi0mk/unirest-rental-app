import { getMongoUri, getSessionSecret } from "@/lib/env";

// Next.js calls register() once, before the server handles any request.
// Both functions throw if their variable is missing. Next.js then logs the error
// and answers every request with a 500, so the app never runs half configured.
export function register() {
  getMongoUri();
  getSessionSecret();
}
