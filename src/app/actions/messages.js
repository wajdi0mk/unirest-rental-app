"use server";

import { getListing } from "@/lib/listings";
import { createMessage } from "@/lib/messages";
import { requireUser } from "@/lib/session";
import { getFieldErrors, messageSchema } from "@/lib/validation";

export async function sendMessage(previousState, formData) {
  const input = Object.fromEntries(formData);
  const user = await requireUser(`/listings/${input.listingId}`);

  const result = messageSchema.safeParse(input);
  if (!result.success) {
    return { errors: getFieldErrors(result.error), values: { body: input.body } };
  }

  const listing = await getListing(input.listingId);
  if (!listing) {
    return { message: "This listing is no longer available.", values: { body: input.body } };
  }
  if (listing.ownerId === user.id) {
    return { message: "You cannot send a message to yourself." };
  }

  await createMessage({ listing, sender: user, body: result.data.body });
  return { sent: true };
}
