import { z } from "zod";
import { CITIES, LISTING_TYPES, MAX_RENT } from "./constants";

// Every field is declared as a string, so an object such as { "$ne": null }
// is rejected here and never reaches a MongoDB query.

const email = z
  .string("Enter your email address.")
  .trim()
  .toLowerCase()
  .max(254, "This email address is too long.")
  .pipe(z.email("Enter a valid email address."));

export const signupSchema = z.object({
  name: z
    .string("Enter your name.")
    .trim()
    .min(2, "Enter at least 2 characters.")
    .max(60, "Use at most 60 characters."),
  email,
  password: z
    .string("Choose a password.")
    .min(8, "Use at least 8 characters.")
    // bcrypt ignores everything after 72 bytes, so longer passwords are refused.
    .refine((value) => Buffer.byteLength(value) <= 72, "This password is too long."),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1),
});

export const listingSchema = z.object({
  title: z
    .string("Enter a title.")
    .trim()
    .min(5, "Enter at least 5 characters.")
    .max(80, "Use at most 80 characters."),
  city: z.enum(CITIES, "Choose a city from the list."),
  type: z.enum(Object.keys(LISTING_TYPES), "Choose a type from the list."),
  rent: z
    .string("Enter the monthly rent.")
    .regex(/^\d+$/, "Enter a whole number of dinars.")
    .transform(Number)
    .pipe(
      z
        .number()
        .min(1, "The rent must be at least 1 TND.")
        .max(MAX_RENT, `The rent must be at most ${MAX_RENT} TND.`),
    ),
  description: z
    .string("Enter a description.")
    .trim()
    .min(20, "Enter at least 20 characters.")
    .max(2000, "Use at most 2000 characters."),
});

export const messageSchema = z.object({
  body: z
    .string("Write a message.")
    .trim()
    .min(10, "Enter at least 10 characters.")
    .max(1000, "Use at most 1000 characters."),
});

// Turns a Zod error into { fieldName: "first message" } for the forms.
export function getFieldErrors(error) {
  const errors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

// Reads the filters from the URL, for example /?city=Tunis&maxRent=400.
// A value that is not valid is ignored instead of being passed to the query.
export function parseFilters(searchParams) {
  const filters = {};
  if (CITIES.includes(searchParams.city)) {
    filters.city = searchParams.city;
  }
  const { maxRent } = searchParams;
  if (typeof maxRent === "string" && /^\d{1,5}$/.test(maxRent) && Number(maxRent) > 0) {
    filters.maxRent = Number(maxRent);
  }
  return filters;
}

// After logging in, the user goes back to the page they came from.
// Only these pages of our own site are allowed, so a link to the login page
// cannot be used to send someone to another website.
export function safeNextPath(value) {
  const allowed = /^\/(messages|listings\/new|listings\/[a-f0-9]{24})$/;
  return typeof value === "string" && allowed.test(value) ? value : "/";
}
