import Link from "next/link";
import { StatusMessage } from "@/components/StatusMessage";
import { getMessagesForOwner } from "@/lib/messages";
import { requireUser } from "@/lib/session";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  const user = await requireUser("/messages");
  const messages = await getMessagesForOwner(user.id);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Messages received</h1>
      {messages.length === 0 ? (
        <StatusMessage title="No messages yet">
          <p>Messages about your listings will appear here.</p>
        </StatusMessage>
      ) : (
        <ul className="space-y-4">
          {messages.map((message) => (
            <li key={message.id} className="space-y-2 rounded-xl border bg-card p-4">
              <p className="wrap-anywhere">
                <span className="font-semibold">{message.senderName}</span> about{" "}
                <Link href={`/listings/${message.listingId}`} className="text-primary underline">
                  {message.listingTitle}
                </Link>
              </p>
              <p className="wrap-anywhere whitespace-pre-line">{message.body}</p>
              <p className="text-sm text-muted-foreground">{formatDate(message.createdAt)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
