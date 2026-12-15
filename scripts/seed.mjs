// Fills the database with invented users, listings and messages.
// Running it again replaces the demo data. Other accounts and their listings
// are not changed.
import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";

const { MONGODB_URI, SEED_PASSWORD } = process.env;
if (!MONGODB_URI || !SEED_PASSWORD || SEED_PASSWORD.length < 8) {
  console.error("Set MONGODB_URI and SEED_PASSWORD (at least 8 characters) in .env.local.");
  process.exit(1);
}

// example.com is reserved for examples, so these addresses belong to nobody.
const demoUsers = [
  { name: "Demo Owner One", email: "owner1@example.com" },
  { name: "Demo Owner Two", email: "owner2@example.com" },
  { name: "Demo Student", email: "student@example.com" },
];

const NOTE = "Invented listing for the demo: this home does not exist.";

// `owner` is the position of the user in the list above.
const demoListings = [
  {
    owner: 0,
    title: "Bright room in a shared flat",
    city: "Tunis",
    type: "room",
    rent: 320,
    description: "Furnished room with a desk and a large window. Shared kitchen and bathroom.",
  },
  {
    owner: 0,
    title: "Small studio with a kitchenette",
    city: "Tunis",
    type: "studio",
    rent: 550,
    description: "Compact studio for one person, with a kitchenette and a private bathroom.",
  },
  {
    owner: 0,
    title: "Two-bedroom apartment to share",
    city: "Ariana",
    type: "apartment",
    rent: 900,
    description: "Second floor, two bedrooms and a living room. Suitable for two or three students.",
  },
  {
    owner: 0,
    title: "Quiet room with a balcony",
    city: "Manouba",
    type: "room",
    rent: 260,
    description: "Room with a small balcony in a calm building. Water is included in the rent.",
  },
  {
    owner: 1,
    title: "Studio close to the sea",
    city: "Sousse",
    type: "studio",
    rent: 480,
    description: "Ground-floor studio with a bed, a table and a wardrobe. Available all year.",
  },
  {
    owner: 1,
    title: "Room for a student, meals not included",
    city: "Sousse",
    type: "room",
    rent: 240,
    description: "Simple furnished room. Access to the kitchen and the washing machine.",
  },
  {
    owner: 1,
    title: "Large apartment for three students",
    city: "Sfax",
    type: "apartment",
    rent: 1050,
    description: "Three bedrooms, one bathroom and a wide living room with a shared study table.",
  },
  {
    owner: 1,
    title: "Furnished studio on a top floor",
    city: "Monastir",
    type: "studio",
    rent: 430,
    description: "Studio with air conditioning and a view over the rooftops. No elevator.",
  },
  {
    owner: 1,
    title: "Economical room in a family house",
    city: "Gabès",
    type: "room",
    rent: 180,
    description: "Independent entrance, shared bathroom and a small courtyard.",
  },
];

// `listing` is the position of the listing in the list above.
const demoMessages = [
  { listing: 0, body: "Hello, is the room still available from September? This is a demo message." },
  { listing: 4, body: "Hello, is the electricity included in the rent? This is a demo message." },
];

const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
try {
  const db = client.db();
  const users = db.collection("users");
  const listings = db.collection("listings");
  const messages = db.collection("messages");

  // Remove what a previous run created.
  const emails = demoUsers.map((user) => user.email);
  const oldUsers = await users.find({ email: { $in: emails } }).toArray();
  const oldIds = oldUsers.map((user) => user._id);
  await messages.deleteMany({ $or: [{ ownerId: { $in: oldIds } }, { senderId: { $in: oldIds } }] });
  await listings.deleteMany({ ownerId: { $in: oldIds } });
  await users.deleteMany({ _id: { $in: oldIds } });

  const passwordHash = await bcrypt.hash(SEED_PASSWORD, 12);
  const now = Date.now();
  const oneHour = 60 * 60 * 1000;

  // insertMany adds the new _id to each document.
  const newUsers = demoUsers.map((user) => ({ ...user, passwordHash, createdAt: new Date(now) }));
  await users.insertMany(newUsers);

  const newListings = demoListings.map(({ owner, description, ...listing }, index) => ({
    ...listing,
    description: `${description}\n\n${NOTE}`,
    ownerId: newUsers[owner]._id,
    createdAt: new Date(now - index * oneHour), // the first one is the newest
  }));
  await listings.insertMany(newListings);

  const student = newUsers[2];
  await messages.insertMany(
    demoMessages.map(({ listing, body }) => ({
      listingId: newListings[listing]._id,
      listingTitle: newListings[listing].title,
      ownerId: newListings[listing].ownerId,
      senderId: student._id,
      senderName: student.name,
      body,
      createdAt: new Date(now),
    })),
  );

  console.log(`Database: ${db.databaseName}`); // "test" means the name is missing from MONGODB_URI
  console.log(`Added ${newUsers.length} users, ${newListings.length} listings and ${demoMessages.length} messages.`);
  console.log(`Log in with SEED_PASSWORD as: ${emails.join(", ")}`);
} finally {
  await client.close();
}
