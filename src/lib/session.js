import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getSessionSecret } from "./env";
import { getUserById } from "./users";

const COOKIE_NAME = "session";
const SEVEN_DAYS = 60 * 60 * 24 * 7; // in seconds

// The session is a signed token holding only the user's id.
// The browser can keep it but cannot change it without breaking the signature.

function getKey() {
  return new TextEncoder().encode(getSessionSecret());
}

export async function createSession(userId) {
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SEVEN_DAYS}s`)
    .sign(getKey());

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true, // JavaScript in the page cannot read it
    secure: process.env.NODE_ENV === "production", // sent over HTTPS only
    sameSite: "lax", // not sent with forms posted from other websites
    path: "/",
    maxAge: SEVEN_DAYS,
  });
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

// Returns { id, name }, or null if nobody is logged in.
// cache() means the header and the page share one lookup per request.
export const getCurrentUser = cache(async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  let payload;
  try {
    const result = await jwtVerify(token, getKey(), { algorithms: ["HS256"] });
    payload = result.payload;
  } catch {
    return null; // expired, or not signed by us
  }
  return getUserById(payload.userId);
});

// For pages and actions that need an account.
export async function requireUser(nextPath = "/") {
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  return user;
}
