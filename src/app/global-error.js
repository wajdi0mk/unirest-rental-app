"use client";

import "./globals.css";
import { StatusMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";

// error.js does not cover the layout, and the header in the layout reads the
// user from the database. If that fails, this page replaces the whole layout.
export default function GlobalErrorPage({ retry }) {
  return (
    <html lang="en">
      <body>
        <StatusMessage title="Something went wrong">
          <p>We could not load this page. Please try again in a moment.</p>
          <Button onClick={() => retry()}>Try again</Button>
        </StatusMessage>
      </body>
    </html>
  );
}
