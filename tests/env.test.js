import { afterEach, describe, expect, it, vi } from "vitest";
import { getMongoUri } from "@/lib/env";

afterEach(() => vi.unstubAllEnvs());

describe("getMongoUri", () => {
  it("requires a database name in the address", () => {
    for (const uri of [
      "",
      "mongodb+srv://user:pass@cluster0.abcde.mongodb.net",
      "mongodb+srv://user:pass@cluster0.abcde.mongodb.net/?appName=Cluster0",
    ]) {
      vi.stubEnv("MONGODB_URI", uri);
      expect(() => getMongoUri()).toThrow("MONGODB_URI");
    }
  });

  it("accepts local, replica set and Atlas addresses", () => {
    for (const uri of [
      "mongodb://127.0.0.1:27017/unirent",
      "mongodb://a:27017,b:27017/unirent?replicaSet=rs0",
      "mongodb+srv://user:pass@cluster0.abcde.mongodb.net/unirent?appName=Cluster0",
    ]) {
      vi.stubEnv("MONGODB_URI", uri);
      expect(getMongoUri()).toBe(uri);
    }
  });
});
