import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteListingForm } from "@/components/DeleteListingForm";
import { MessageForm } from "@/components/MessageForm";
import { Button } from "@/components/ui/button";
import { LISTING_TYPES } from "@/lib/constants";
import { getListing } from "@/lib/listings";
import { getCurrentUser } from "@/lib/session";
import { getUserById } from "@/lib/users";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Listing" };

export default async function ListingPage({ params }) {
  const { id } = await params;
  const listing = await getListing(id);
  if (!listing) notFound();

  const owner = await getUserById(listing.ownerId); // only the id and the name
  const user = await getCurrentUser();

  return (
    <div className="space-y-6">
      <p>
        <Link href="/" className="text-sm text-primary underline">
          All listings
        </Link>
      </p>
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <article className="space-y-6">
          <figure className="space-y-2">
            <Image
              src={`/placeholders/${listing.type}.svg`}
              alt=""
              width={640}
              height={360}
              loading="eager"
              className="w-full rounded-xl border"
            />
            <figcaption className="text-sm text-muted-foreground">
              Placeholder drawing, not a photo of this home.
            </figcaption>
          </figure>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold wrap-anywhere">{listing.title}</h1>
            <p className="text-muted-foreground">
              {listing.city} · {LISTING_TYPES[listing.type]}
            </p>
            <p>
              <span className="text-2xl font-bold">{listing.rent} TND</span>
              <span className="text-muted-foreground"> per month</span>
            </p>
          </div>
          <p className="wrap-anywhere whitespace-pre-line">{listing.description}</p>
          <p className="text-sm text-muted-foreground">
            Posted by {owner?.name ?? "a former user"} on {formatDate(listing.createdAt)}
          </p>
        </article>

        <aside className="h-fit space-y-4 rounded-xl border bg-card p-4">
          <ContactPanel user={user} listing={listing} />
        </aside>
      </div>
    </div>
  );
}

// Owners can delete, other users can write, visitors are asked to log in.
function ContactPanel({ user, listing }) {
  if (!user) {
    return (
      <>
        <h2 className="text-lg font-semibold">Contact the owner</h2>
        <p className="text-sm text-muted-foreground">You need an account to send a message.</p>
        <Button asChild size="lg" className="w-full">
          <Link href={`/login?next=/listings/${listing.id}`}>Log in to send a message</Link>
        </Button>
      </>
    );
  }

  if (user.id === listing.ownerId) {
    return (
      <>
        <h2 className="text-lg font-semibold">This is your listing</h2>
        <p className="text-sm">
          <Link href="/messages" className="text-primary underline">
            Read your messages
          </Link>
        </p>
        <DeleteListingForm listingId={listing.id} />
      </>
    );
  }

  return (
    <>
      <h2 className="text-lg font-semibold">Contact the owner</h2>
      <MessageForm listingId={listing.id} />
    </>
  );
}
