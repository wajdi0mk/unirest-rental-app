"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createListing, deleteListing } from "@/lib/listings";
import { requireUser } from "@/lib/session";
import { getFieldErrors, listingSchema } from "@/lib/validation";

export async function postListing(previousState, formData) {
  const user = await requireUser("/listings/new");

  // Only the expected fields are read. The owner always comes from the session.
  const input = {
    title: formData.get("title"),
    city: formData.get("city"),
    type: formData.get("type"),
    rent: formData.get("rent"),
    description: formData.get("description"),
  };
  const result = listingSchema.safeParse(input);
  if (!result.success) {
    return { errors: getFieldErrors(result.error), values: input };
  }

  const id = await createListing(user.id, result.data);
  revalidatePath("/");
  redirect(`/listings/${id}`);
}

export async function removeListing(previousState, formData) {
  const user = await requireUser();

  const deleted = await deleteListing(formData.get("listingId"), user.id);
  if (!deleted) {
    return { message: "This listing could not be deleted." };
  }
  revalidatePath("/");
  redirect("/");
}
