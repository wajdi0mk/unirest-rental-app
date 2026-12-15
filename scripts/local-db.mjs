// Starts a temporary MongoDB on this computer, for development only.
// The data is lost when the script stops.
import { MongoMemoryServer } from "mongodb-memory-server";

const server = await MongoMemoryServer.create({ instance: { port: 27017, ip: "127.0.0.1" } });
console.log(`MongoDB is running at ${server.getUri("unirent")}`);
console.log("Press Ctrl+C to stop it.");
