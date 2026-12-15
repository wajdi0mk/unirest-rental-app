import { MESSAGES_LIMIT } from "./constants";
import { getDb, toObjectId } from "./db";

// `listing` and `sender` are loaded on the server, never taken from the form.
// The title and the name are copied into the message so that the messages page
// needs only one query.
export async function createMessage({ listing, sender, body }) {
  const db = await getDb();
  await db.collection("messages").insertOne({
    listingId: toObjectId(listing.id),
    listingTitle: listing.title,
    ownerId: toObjectId(listing.ownerId),
    senderId: toObjectId(sender.id),
    senderName: sender.name,
    body,
    createdAt: new Date(),
  });
}

// Messages received by one owner, newest first.
export async function getMessagesForOwner(ownerId) {
  const db = await getDb();
  const docs = await db
    .collection("messages")
    .find({ ownerId: toObjectId(ownerId) })
    .sort({ createdAt: -1 })
    .limit(MESSAGES_LIMIT)
    .toArray();

  return docs.map((doc) => ({
    id: doc._id.toString(),
    listingId: doc.listingId.toString(),
    listingTitle: doc.listingTitle,
    senderName: doc.senderName,
    body: doc.body,
    createdAt: doc.createdAt,
  }));
}
