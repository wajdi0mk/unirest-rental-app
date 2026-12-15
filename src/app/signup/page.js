import { redirect } from "next/navigation";
import { SignupForm } from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/session";
import { safeNextPath } from "@/lib/validation";

export const metadata = { title: "Sign up" };

export default async function SignupPage({ searchParams }) {
  const next = safeNextPath((await searchParams).next);
  if (await getCurrentUser()) redirect(next);

  return (
    <div className="mx-auto max-w-sm space-y-6">
      <h1 className="text-2xl font-bold">Create an account</h1>
      <SignupForm next={next} />
    </div>
  );
}
