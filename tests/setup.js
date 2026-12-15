import { beforeEach, inject, vi } from "vitest";
import { getDb } from "@/lib/db";

// Always use the temporary database, whatever is set on this computer.
process.env.MONGODB_URI = inject("mongoUri");
process.env.SESSION_SECRET = "a-secret-used-only-by-the-automated-tests";

// Outside a real request Next.js has no cookies, redirects or page cache, so
// the tests replace those three functions with simple versions.
const cookieJar = new Map();

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name) => cookieJar.get(name),
    set: (name, value, options) => cookieJar.set(name, { value, options }),
    delete: (name) => cookieJar.delete(name),
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: (path) => {
    throw new Error(`redirect: ${path}`); // the real one also stops the action
  },
}));

vi.mock("next/cache", () => ({ revalidatePath: () => {} }));

beforeEach(async () => {
  cookieJar.clear();
  const db = await getDb();
  for (const name of ["users", "listings", "messages"]) {
    await db.collection(name).deleteMany({});
  }
});
