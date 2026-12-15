"use client";

import { useActionState } from "react";
import { removeListing } from "@/app/actions/listings";
import { FormMessage } from "./FormFields";
import { Button } from "./ui/button";

export function DeleteListingForm({ listingId }) {
  const [state, formAction, isPending] = useActionState(removeListing, {});

  function askFirst(event) {
    if (!window.confirm("Delete this listing and the messages it received?")) {
      event.preventDefault();
    }
  }

  return (
    <form action={formAction} onSubmit={askFirst} className="space-y-4">
      <FormMessage>{state.message}</FormMessage>
      <input type="hidden" name="listingId" value={listingId} />
      <Button type="submit" variant="destructive" size="lg" disabled={isPending}>
        {isPending ? "Deleting..." : "Delete listing"}
      </Button>
    </form>
  );
}
