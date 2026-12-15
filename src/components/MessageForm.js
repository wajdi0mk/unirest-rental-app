"use client";

import { useActionState } from "react";
import { sendMessage } from "@/app/actions/messages";
import { FormMessage, TextareaField } from "./FormFields";
import { Button } from "./ui/button";

export function MessageForm({ listingId }) {
  const [state, formAction, isPending] = useActionState(sendMessage, {});

  if (state.sent) {
    return <p role="status">Your message was sent to the owner.</p>;
  }

  return (
    <form action={formAction} className="space-y-4">
      <FormMessage>{state.message}</FormMessage>
      <input type="hidden" name="listingId" value={listingId} />
      <TextareaField
        name="body"
        label="Your message"
        hint="The owner sees your name and this text. They cannot reply here, so say how to reach you."
        rows={5}
        required
        minLength={10}
        maxLength={1000}
        defaultValue={state.values?.body}
        error={state.errors?.body}
      />
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
