"use client";

import { useActionState } from "react";
import { postListing } from "@/app/actions/listings";
import { CITIES, LISTING_TYPES, MAX_RENT } from "@/lib/constants";
import { FormMessage, SelectField, TextareaField, TextField } from "./FormFields";
import { Button } from "./ui/button";

export function ListingForm() {
  const [state, formAction, isPending] = useActionState(postListing, {});
  const { errors, values } = state;

  return (
    <form action={formAction} className="space-y-4">
      <FormMessage>{errors && "Please correct the fields below."}</FormMessage>
      <TextField
        name="title"
        label="Title"
        required
        minLength={5}
        maxLength={80}
        defaultValue={values?.title}
        error={errors?.title}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {/* React does not update the default value of a select after the form is
            submitted. Changing the key creates it again with the right value. */}
        <SelectField
          key={`city-${values?.city}`}
          name="city"
          label="City"
          required
          emptyText="Choose a city"
          options={CITIES.map((city) => [city, city])}
          defaultValue={values?.city}
          error={errors?.city}
        />
        <SelectField
          key={`type-${values?.type}`}
          name="type"
          label="Type"
          required
          emptyText="Choose a type"
          options={Object.entries(LISTING_TYPES)}
          defaultValue={values?.type}
          error={errors?.type}
        />
      </div>
      <TextField
        name="rent"
        label="Monthly rent (TND)"
        type="number"
        inputMode="numeric"
        required
        min={1}
        max={MAX_RENT}
        defaultValue={values?.rent}
        error={errors?.rent}
      />
      <TextareaField
        name="description"
        label="Description"
        hint="This text is public, so do not include your phone number or address."
        rows={6}
        required
        minLength={20}
        maxLength={2000}
        defaultValue={values?.description}
        error={errors?.description}
      />
      <Button type="submit" size="lg" disabled={isPending}>
        {isPending ? "Posting..." : "Post listing"}
      </Button>
    </form>
  );
}
