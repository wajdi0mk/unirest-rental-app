import { redirect } from "next/navigation";
import { LoginForm } from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/session";
import { safeNextPath } from "@/lib/validation";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  const next = safeNextPath((await searchParams).next);
  if (await getCurrentUser()) redirect(next);

  return (
    <div className="mx-auto max-w-sm space-y-6">
      <h1 className="text-2xl font-bold">Log in</h1>
      <LoginForm next={next} />
    </div>
  );
}
