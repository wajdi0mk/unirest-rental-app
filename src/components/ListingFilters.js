import Form from "next/form";
import Link from "next/link";
import { CITIES } from "@/lib/constants";
import { SelectField, TextField } from "./FormFields";
import { Button } from "./ui/button";

// This form submits with GET: the browser puts the fields in the URL, for
// example /?city=Tunis&maxRent=400, so a search can be shared or bookmarked.
export function ListingFilters({ filters }) {
  const { city = "", maxRent = "" } = filters;

  return (
    // The key resets the fields when the filters in the URL change.
    <Form
      key={`${city}-${maxRent}`}
      action="/"
      className="grid items-end gap-4 rounded-xl border bg-card p-4 sm:grid-cols-[1fr_1fr_auto]"
    >
      <SelectField
        name="city"
        label="City"
        emptyText="All cities"
        options={CITIES.map((name) => [name, name])}
        defaultValue={city}
      />
      <TextField
        name="maxRent"
        label="Maximum rent (TND per month)"
        type="number"
        inputMode="numeric"
        min={1}
        max={99999}
        placeholder="Any"
        defaultValue={maxRent}
      />
      <div className="flex gap-2">
        <Button type="submit" size="lg" className="h-10.5 flex-1 px-4">
          Search
        </Button>
        {(city || maxRent) && (
          <Button asChild variant="outline" size="lg" className="h-10.5 px-4">
            <Link href="/">Clear</Link>
          </Button>
        )}
      </div>
    </Form>
  );
}
