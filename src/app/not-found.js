import Link from "next/link";
import { StatusMessage } from "@/components/StatusMessage";

export default function NotFound() {
  return (
    <StatusMessage title="Page not found">
      <p>This page does not exist, or the listing was deleted.</p>
      <Link href="/" className="text-primary underline">
        See all listings
      </Link>
    </StatusMessage>
  );
}
