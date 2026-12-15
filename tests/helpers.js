import { createListing } from "@/lib/listings";
import { createUser } from "@/lib/users";

export const PASSWORD = "correct-password";

export function toFormData(fields) {
  const formData = new FormData();
  for (const [name, value] of Object.entries(fields)) {
    formData.append(name, value);
  }
  return formData;
}

export function addUser(name) {
  return createUser({ name, email: `${name.toLowerCase()}@example.com`, password: PASSWORD });
}

export function addListing(ownerId, changes) {
  return createListing(ownerId, {
    title: "Test listing",
    city: "Tunis",
    type: "room",
    rent: 300,
    description: "A listing used by the automated tests.",
    ...changes,
  });
}
