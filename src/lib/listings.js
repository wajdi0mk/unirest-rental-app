import { LISTINGS_LIMIT } from "./constants";
import { getDb, toObjectId } from "./db";

// Turns a MongoDB document into a plain object that pages can use.
function toListing(doc) {
  return {
    id: doc._id.toString(),
    ownerId: doc.ownerId.toString(),
    title: doc.title,
    city: doc.city,
    type: doc.type,
    rent: doc.rent,
    description: doc.description,
    createdAt: doc.createdAt,
  };
}

// `filters` comes from parseFilters, so the values are already checked.
export async function findListings(filters) {
  const query = {};
  if (filters.city) {
    query.city = filters.city;
  }
  if (filters.maxRent) {
    query.rent = { $lte: filters.maxRent };
  }

  const db = await getDb();
  const docs = await db
    .collection("listings")
    .find(query)
    .sort({ createdAt: -1 })
    .limit(LISTINGS_LIMIT)
    .toArray();
  return docs.map(toListing);
}

export async function getListing(id) {
  const _id = toObjectId(id);
  if (!_id) return null;

  const db = await getDb();
  const doc = await db.collection("listings").findOne({ _id });
  return doc ? toListing(doc) : null;
}

// Returns the id of the new listing.
export async function createListing(ownerId, { title, city, type, rent, description }) {
  const db = await getDb();
  const result = await db.collection("listings").insertOne({
    ownerId: toObjectId(ownerId),
    title,
    city,
    type,
    rent,
    description,
    createdAt: new Date(),
  });
  return result.insertedId.toString();
}

// The owner is part of the query, so a user can only delete their own listing.
// Returns true if a listing was deleted.
export async function deleteListing(id, ownerId) {
  const _id = toObjectId(id);
  if (!_id) return false;

  const db = await getDb();
  const result = await db
    .collection("listings")
    .deleteOne({ _id, ownerId: toObjectId(ownerId) });
  if (result.deletedCount === 0) return false;

  await db.collection("messages").deleteMany({ listingId: _id });
  return true;
}
