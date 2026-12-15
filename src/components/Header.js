import { Home } from "lucide-react";
import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { getCurrentUser } from "@/lib/session";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "./ui/button";

const navLinkClass = "text-sm font-medium text-muted-foreground hover:text-foreground";

export async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Home className="size-6 text-primary" aria-hidden="true" />
          <span className="text-xl font-bold">UniRent</span>
        </Link>

        {/* On phones the links move to their own line below the logo. */}
        <nav aria-label="Main" className="order-last flex w-full gap-6 md:order-none md:w-auto">
          <Link href="/" className={navLinkClass}>
            Listings
          </Link>
          <Link href="/listings/new" className={navLinkClass}>
            Post a listing
          </Link>
          {user && (
            <Link href="/messages" className={navLinkClass}>
              Messages
            </Link>
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <>
              <span className="hidden text-sm text-muted-foreground sm:inline">{user.name}</span>
              <form action={logout}>
                <Button type="submit" variant="outline" size="lg">
                  Log out
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="lg">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild size="lg">
                <Link href="/signup">Sign up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
