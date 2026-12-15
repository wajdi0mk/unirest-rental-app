import Link from "next/link";
import { Suspense } from "react";
import { ListingCard } from "@/components/ListingCard";
import { ListingFilters } from "@/components/ListingFilters";
import { Loading } from "@/components/Loading";
import { StatusMessage } from "@/components/StatusMessage";
import { LISTINGS_LIMIT } from "@/lib/constants";
import { findListings } from "@/lib/listings";
import { parseFilters } from "@/lib/validation";

export default async function ListingsPage({ searchParams }) {
  const filters = parseFilters(await searchParams);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold">Student housing in Tunisia</h1>
        <p className="text-muted-foreground">
          Find a room, a studio or an apartment, then write to the owner.
        </p>
      </div>
      <ListingFilters filters={filters} />
      {/* The new key makes the loading text appear again for each search. */}
      <Suspense key={JSON.stringify(filters)} fallback={<Loading text="Loading listings..." />}>
        <ListingResults filters={filters} />
      </Suspense>
    </div>
  );
}

async function ListingResults({ filters }) {
  const listings = await findListings(filters);

  if (listings.length === 0) {
    const hasFilters = Boolean(filters.city || filters.maxRent);
    return hasFilters ? (
      <StatusMessage title="No listings found">
        <p>Try another city or a higher maximum rent.</p>
      </StatusMessage>
    ) : (
      <StatusMessage title="No listings yet">
        <p>
          Be the first to{" "}
          <Link href="/listings/new" className="text-primary underline">
            post a listing
          </Link>
          .
        </p>
      </StatusMessage>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-sm text-muted-foreground">
        {listings.length === LISTINGS_LIMIT
          ? `The ${LISTINGS_LIMIT} newest listings. Use the filters to see others.`
          : `${listings.length} ${listings.length === 1 ? "listing" : "listings"}`}
      </h2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <li key={listing.id}>
            <ListingCard listing={listing} />
          </li>
        ))}
      </ul>
    </section>
  );
}
