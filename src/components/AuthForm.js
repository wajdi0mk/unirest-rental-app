"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, signup } from "@/app/actions/auth";
import { FormMessage, TextField } from "./FormFields";
import { Button } from "./ui/button";

// `next` is the page to go back to once the user is logged in.

export function LoginForm({ next }) {
  const [state, formAction, isPending] = useActionState(login, {});

  return (
    <form action={formAction} className="space-y-4">
      <FormMessage>{state.message}</FormMessage>
      <input type="hidden" name="next" value={next} />
      <TextField
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
      />
      <TextField
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        required
      />
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Logging in..." : "Log in"}
      </Button>
      <p className="text-sm text-muted-foreground">
        No account yet?{" "}
        <Link href={`/signup?next=${encodeURIComponent(next)}`} className="text-primary underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}

export function SignupForm({ next }) {
  const [state, formAction, isPending] = useActionState(signup, {});

  return (
    <form action={formAction} className="space-y-4">
      <FormMessage>{state.errors && "Please correct the fields below."}</FormMessage>
      <input type="hidden" name="next" value={next} />
      <TextField
        name="name"
        label="Name"
        hint="Shown on your listings and messages."
        autoComplete="name"
        required
        minLength={2}
        maxLength={60}
        defaultValue={state.values?.name}
        error={state.errors?.name}
      />
      <TextField
        name="email"
        label="Email"
        hint="Never shown to other users."
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.errors?.email}
      />
      <TextField
        name="password"
        label="Password"
        hint="At least 8 characters."
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        error={state.errors?.password}
      />
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Creating your account..." : "Sign up"}
      </Button>
      <p className="text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="text-primary underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
