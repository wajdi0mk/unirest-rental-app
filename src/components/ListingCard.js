import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LISTING_TYPES } from "@/lib/constants";

export function ListingCard({ listing }) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="block h-full overflow-hidden rounded-xl border bg-card outline-none hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Image
        src={`/placeholders/${listing.type}.svg`}
        alt=""
        width={640}
        height={360}
        loading="eager"
        className="w-full"
      />
      <div className="space-y-2 p-4">
        <h3 className="font-semibold wrap-anywhere">{listing.title}</h3>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-4" aria-hidden="true" />
          {listing.city} · {LISTING_TYPES[listing.type]}
        </p>
        <p>
          <span className="text-lg font-bold">{listing.rent} TND</span>
          <span className="text-sm text-muted-foreground"> per month</span>
        </p>
      </div>
    </Link>
  );
}
