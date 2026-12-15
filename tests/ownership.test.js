import { describe, expect, it } from "vitest";
import { postListing, removeListing } from "@/app/actions/listings";
import { sendMessage } from "@/app/actions/messages";
import { findListings, getListing } from "@/lib/listings";
import { getMessagesForOwner } from "@/lib/messages";
import { createSession } from "@/lib/session";
import { addListing, addUser, toFormData } from "./helpers";

const listingFields = {
  title: "Room near the park",
  city: "Tunis",
  type: "room",
  rent: "300",
  description: "A furnished room with a desk.",
};
const body = "Hello, is this still available?";

describe("posting a listing", () => {
  it("requires an account", async () => {
    await expect(postListing({}, toFormData(listingFields))).rejects.toThrow("redirect: /login");
    expect(await findListings({})).toEqual([]);
  });

  it("uses the logged-in user as the owner, whatever the form says", async () => {
    const aliceId = await addUser("Alice");
    const bobId = await addUser("Bob");
    await createSession(aliceId);

    const form = toFormData({ ...listingFields, ownerId: bobId });
    await expect(postListing({}, form)).rejects.toThrow("redirect: /listings/");

    const [listing] = await findListings({});
    expect(listing).toMatchObject({ ownerId: aliceId, rent: 300 });
  });

  it("checks the fields on the server", async () => {
    await createSession(await addUser("Alice"));
    const form = toFormData({ ...listingFields, city: "Atlantis", rent: "-1" });
    const state = await postListing({}, form);

    expect(Object.keys(state.errors)).toEqual(["city", "rent"]);
    expect(await findListings({})).toEqual([]);
  });
});

describe("deleting a listing", () => {
  it("is refused for visitors and for other users", async () => {
    const listingId = await addListing(await addUser("Alice"));
    const form = toFormData({ listingId });

    await expect(removeListing({}, form)).rejects.toThrow("redirect: /login");

    await createSession(await addUser("Bob"));
    expect((await removeListing({}, form)).message).toContain("could not be deleted");

    expect(await getListing(listingId)).not.toBeNull();
  });

  it("works for the owner and removes the listing's messages", async () => {
    const aliceId = await addUser("Alice");
    const listingId = await addListing(aliceId);
    await createSession(await addUser("Bob"));
    await sendMessage({}, toFormData({ listingId, body }));

    await createSession(aliceId);
    await expect(removeListing({}, toFormData({ listingId }))).rejects.toThrow("redirect: /");

    expect(await getListing(listingId)).toBeNull();
    expect(await getMessagesForOwner(aliceId)).toEqual([]);
  });
});

describe("messages", () => {
  it("require an account", async () => {
    const aliceId = await addUser("Alice");
    const listingId = await addListing(aliceId);

    const sending = sendMessage({}, toFormData({ listingId, body }));
    await expect(sending).rejects.toThrow("redirect: /login");
    expect(await getMessagesForOwner(aliceId)).toEqual([]);
  });

  it("reach only the owner of the listing, without the sender's email", async () => {
    const aliceId = await addUser("Alice");
    const bobId = await addUser("Bob");
    const listingId = await addListing(aliceId);

    await createSession(bobId);
    expect(await sendMessage({}, toFormData({ listingId, body }))).toEqual({ sent: true });

    const received = await getMessagesForOwner(aliceId);
    expect(received).toHaveLength(1);
    expect(received[0]).toMatchObject({ listingId, senderName: "Bob", body });
    expect(JSON.stringify(received)).not.toContain("bob@example.com");
    expect(await getMessagesForOwner(bobId)).toEqual([]);
  });

  it("cannot be sent to yourself", async () => {
    const aliceId = await addUser("Alice");
    const listingId = await addListing(aliceId);
    await createSession(aliceId);

    const state = await sendMessage({}, toFormData({ listingId, body }));
    expect(state.message).toContain("yourself");
    expect(await getMessagesForOwner(aliceId)).toEqual([]);
  });
});
