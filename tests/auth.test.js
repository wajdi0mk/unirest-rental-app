import { cookies } from "next/headers";
import { describe, expect, it, vi } from "vitest";
import { login, logout, signup } from "@/app/actions/auth";
import { getDb } from "@/lib/db";
import { getSessionSecret } from "@/lib/env";
import { createSession, getCurrentUser } from "@/lib/session";
import { safeNextPath } from "@/lib/validation";
import { addUser, PASSWORD, toFormData } from "./helpers";

async function getSessionCookie() {
  return (await cookies()).get("session");
}

describe("signup", () => {
  it("stores a hash instead of the password and logs the user in", async () => {
    const form = toFormData({ name: "Sami", email: "Sami@Example.com", password: PASSWORD });
    await expect(signup({}, form)).rejects.toThrow("redirect: /");

    const user = await (await getDb()).collection("users").findOne({ email: "sami@example.com" });
    expect(user.passwordHash).toMatch(/^\$2b\$12\$/);
    expect(JSON.stringify(user)).not.toContain(PASSWORD);

    const cookie = await getSessionCookie();
    expect(cookie.options).toMatchObject({ httpOnly: true, sameSite: "lax" });
    expect(await getCurrentUser()).toEqual({ id: user._id.toString(), name: "Sami" });
  });

  it("refuses an email that already has an account", async () => {
    await addUser("Sami");
    const form = toFormData({ name: "Other", email: "SAMI@example.com", password: PASSWORD });
    const state = await signup({}, form);

    expect(state.errors.email).toContain("already exists");
    expect(await getSessionCookie()).toBeUndefined();
  });

  it("checks the fields on the server and never sends the password back", async () => {
    const state = await signup({}, toFormData({ name: "S", email: "nope", password: "short" }));

    expect(Object.keys(state.errors)).toEqual(["name", "email", "password"]);
    expect(state.values).toEqual({ name: "S", email: "nope" });
  });
});

describe("login", () => {
  it("accepts the right password", async () => {
    await addUser("Sami");
    const form = toFormData({ email: "sami@example.com", password: PASSWORD, next: "/messages" });
    await expect(login({}, form)).rejects.toThrow("redirect: /messages");
    expect((await getCurrentUser()).name).toBe("Sami");
  });

  it("gives the same message for a wrong password and an unknown email", async () => {
    await addUser("Sami");
    const wrong = await login({}, toFormData({ email: "sami@example.com", password: "wrong-one" }));
    const unknown = await login({}, toFormData({ email: "x@example.com", password: "wrong-one" }));

    expect(wrong.message).toBe("Incorrect email or password.");
    expect(unknown.message).toBe(wrong.message);
    expect(await getSessionCookie()).toBeUndefined();
  });

  it("refuses MongoDB operators instead of text", async () => {
    await addUser("Sami");
    // A real FormData only holds text and files. This imitates a crafted request.
    const crafted = new Map([
      ["email", { $ne: null }],
      ["password", { $ne: null }],
    ]);
    const state = await login({}, crafted);
    expect(state.message).toBe("Incorrect email or password.");
  });
});

describe("session", () => {
  it("ends when the user logs out", async () => {
    await createSession(await addUser("Sami"));
    await expect(logout()).rejects.toThrow("redirect: /");
    expect(await getCurrentUser()).toBeNull();
  });

  it("refuses a cookie signed with another secret", async () => {
    const userId = await addUser("Sami");
    vi.stubEnv("SESSION_SECRET", "another-secret-that-is-long-enough-to-be-used");
    await createSession(userId);
    vi.unstubAllEnvs();

    expect(await getSessionCookie()).toBeDefined();
    expect(await getCurrentUser()).toBeNull();
  });

  it("has no fallback when the secret is missing or too short", () => {
    vi.stubEnv("SESSION_SECRET", "");
    expect(() => getSessionSecret()).toThrow("SESSION_SECRET");
    vi.stubEnv("SESSION_SECRET", "too-short");
    expect(() => getSessionSecret()).toThrow("SESSION_SECRET");
    vi.unstubAllEnvs();
  });
});

describe("safeNextPath", () => {
  it("only allows pages of this site", () => {
    expect(safeNextPath("/listings/new")).toBe("/listings/new");
    expect(safeNextPath("https://example.com")).toBe("/");
    expect(safeNextPath("//example.com")).toBe("/");
    expect(safeNextPath(undefined)).toBe("/");
  });
});
