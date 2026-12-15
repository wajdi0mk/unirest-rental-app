import { MongoClient, ObjectId } from "mongodb";
import { getMongoUri } from "./env";

async function connect() {
  const client = new MongoClient(getMongoUri(), { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  const db = client.db();

  // createIndex does nothing if the index already exists.
  // The unique index is what really prevents two accounts with the same email.
  await db.collection("users").createIndex({ email: 1 }, { unique: true });
  await db.collection("listings").createIndex({ city: 1, rent: 1 });
  await db.collection("messages").createIndex({ ownerId: 1, createdAt: -1 });

  return db;
}

// The connection is kept on globalThis so that every request shares it, and so
// that hot reloading in development does not open a new one each time.
export async function getDb() {
  if (!globalThis.dbPromise) {
    globalThis.dbPromise = connect();
  }
  try {
    return await globalThis.dbPromise;
  } catch (error) {
    globalThis.dbPromise = null; // let the next request try again
    throw error;
  }
}

// Ids come from URLs and forms, so they can be anything.
// Returns null unless the value is a valid 24-character id string.
export function toObjectId(value) {
  if (typeof value !== "string" || !/^[a-f0-9]{24}$/.test(value)) {
    return null;
  }
  return new ObjectId(value);
}
