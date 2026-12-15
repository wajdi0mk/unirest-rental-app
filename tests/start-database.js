import { MongoMemoryServer } from "mongodb-memory-server";

// Runs once before all the tests. The database is temporary and local.
export default async function startDatabase(project) {
  const server = await MongoMemoryServer.create();
  project.provide("mongoUri", server.getUri("unirent-test"));
  return () => server.stop(); // runs after all the tests
}
