"use client";

import { StatusMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";

// Shown when a page or an action fails, for example if the database is down.
// The details stay in the server log.
export default function ErrorPage({ retry }) {
  return (
    <StatusMessage title="Something went wrong">
      <p>We could not load this page. Please try again in a moment.</p>
      <Button onClick={() => retry()}>Try again</Button>
    </StatusMessage>
  );
}
