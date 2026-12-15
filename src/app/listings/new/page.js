import { ListingForm } from "@/components/ListingForm";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Post a listing" };

export default async function NewListingPage() {
  await requireUser("/listings/new");

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-2xl font-bold">Post a listing</h1>
      <ListingForm />
    </div>
  );
}
