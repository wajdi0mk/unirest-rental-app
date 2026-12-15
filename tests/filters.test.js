import { describe, expect, it } from "vitest";
import { findListings } from "@/lib/listings";
import { parseFilters } from "@/lib/validation";
import { addListing, addUser } from "./helpers";

describe("parseFilters", () => {
  it("reads the city and the maximum rent", () => {
    expect(parseFilters({ city: "Tunis", maxRent: "400" })).toEqual({ city: "Tunis", maxRent: 400 });
  });

  it("ignores values that are not valid", () => {
    expect(parseFilters({ city: "Atlantis", maxRent: "-5" })).toEqual({});
    expect(parseFilters({ city: "", maxRent: "" })).toEqual({});
  });

  it("ignores MongoDB operators and repeated parameters", () => {
    expect(parseFilters({ city: { $ne: null }, maxRent: { $gt: 0 } })).toEqual({});
    expect(parseFilters({ city: ["Tunis", "Sfax"], maxRent: ["1", "2"] })).toEqual({});
  });
});

describe("findListings", () => {
  async function findTitles(filters) {
    const listings = await findListings(filters);
    return listings.map((listing) => listing.title).sort();
  }

  it("applies the filters in the database query", async () => {
    const ownerId = await addUser("Owner");
    await addListing(ownerId, { title: "Tunis 300", city: "Tunis", rent: 300 });
    await addListing(ownerId, { title: "Tunis 700", city: "Tunis", rent: 700 });
    await addListing(ownerId, { title: "Sfax 300", city: "Sfax", rent: 300 });

    expect(await findTitles({})).toEqual(["Sfax 300", "Tunis 300", "Tunis 700"]);
    expect(await findTitles({ city: "Tunis" })).toEqual(["Tunis 300", "Tunis 700"]);
    expect(await findTitles({ maxRent: 300 })).toEqual(["Sfax 300", "Tunis 300"]);
    expect(await findTitles({ maxRent: 299 })).toEqual([]);
    expect(await findTitles({ city: "Tunis", maxRent: 300 })).toEqual(["Tunis 300"]);
  });
});
