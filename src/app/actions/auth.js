"use server";

import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/session";
import { checkLogin, createUser } from "@/lib/users";
import { getFieldErrors, loginSchema, safeNextPath, signupSchema } from "@/lib/validation";

// The forms call these actions with the previous state and the submitted data.
// The returned `values` refill the form after an error. The password is never
// sent back.

export async function signup(previousState, formData) {
  const input = Object.fromEntries(formData);
  const values = { name: input.name, email: input.email };

  const result = signupSchema.safeParse(input);
  if (!result.success) {
    return { errors: getFieldErrors(result.error), values };
  }

  const userId = await createUser(result.data);
  if (!userId) {
    return { errors: { email: "An account with this email already exists." }, values };
  }

  await createSession(userId);
  redirect(safeNextPath(input.next));
}

export async function login(previousState, formData) {
  const input = Object.fromEntries(formData);

  // The same message for every failure, so it does not reveal whether the
  // email has an account.
  const failure = {
    message: "Incorrect email or password.",
    values: { email: input.email },
  };

  const result = loginSchema.safeParse(input);
  if (!result.success) return failure;

  const userId = await checkLogin(result.data);
  if (!userId) return failure;

  await createSession(userId);
  redirect(safeNextPath(input.next));
}

export async function logout() {
  await deleteSession();
  redirect("/");
}
