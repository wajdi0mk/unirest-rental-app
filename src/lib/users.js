import bcrypt from "bcryptjs";
import { getDb, toObjectId } from "./db";

const BCRYPT_ROUNDS = 12;

// The hash of a random password nobody knows. See checkLogin below.
const DUMMY_HASH = "$2b$12$djRF8nV.MjZCEUCMc1GP8e7hat1hkmqzddBsDEXZTop8D/5Nswzce";

// Returns the new user's id, or null if the email is already used.
export async function createUser({ name, email, password }) {
  const db = await getDb();
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  try {
    const result = await db
      .collection("users")
      .insertOne({ name, email, passwordHash, createdAt: new Date() });
    return result.insertedId.toString();
  } catch (error) {
    if (error.code === 11000) {
      return null; // duplicate key: the unique index on email refused it
    }
    throw error;
  }
}

// Returns the user's id, or null if the email or the password is wrong.
export async function checkLogin({ email, password }) {
  const db = await getDb();
  const user = await db.collection("users").findOne({ email });

  // Compare even when the user does not exist. Otherwise the faster answer
  // would reveal which emails have an account.
  const isCorrect = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);

  return user && isCorrect ? user._id.toString() : null;
}

// Only the id and the name are read: the email and the password hash never
// leave the database.
export async function getUserById(id) {
  const _id = toObjectId(id);
  if (!_id) return null;

  const db = await getDb();
  const user = await db.collection("users").findOne({ _id }, { projection: { name: 1 } });
  return user ? { id: user._id.toString(), name: user.name } : null;
}
