// Small form building blocks shared by every form.
// Each field links its label, hint and error message to the input, so screen
// readers announce them.

const inputClass =
  "w-full rounded-lg border border-input bg-background py-2 text-base outline-none " +
  "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 " +
  "aria-invalid:border-destructive dark:bg-input/30";

function Field({ name, label, hint, error, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${name}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(name, hint, error) {
  const ids = [];
  if (hint) ids.push(`${name}-hint`);
  if (error) ids.push(`${name}-error`);
  return ids.join(" ") || undefined;
}

export function TextField({ name, label, hint, error, ...inputProps }) {
  return (
    <Field name={name} label={label} hint={hint} error={error}>
      <input
        id={name}
        name={name}
        className={`${inputClass} px-3`}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(name, hint, error)}
        {...inputProps}
      />
    </Field>
  );
}

export function TextareaField({ name, label, hint, error, ...textareaProps }) {
  return (
    <Field name={name} label={label} hint={hint} error={error}>
      <textarea
        id={name}
        name={name}
        className={`${inputClass} px-3`}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(name, hint, error)}
        {...textareaProps}
      />
    </Field>
  );
}

// `options` is a list of [value, text] pairs. `emptyText` is the first choice.
export function SelectField({ name, label, hint, error, options, emptyText, ...selectProps }) {
  return (
    <Field name={name} label={label} hint={hint} error={error}>
      <select
        id={name}
        name={name}
        className={`${inputClass} h-10.5 px-2`}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(name, hint, error)}
        {...selectProps}
      >
        <option value="">{emptyText}</option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </Field>
  );
}

// The message for the whole form, for example "Incorrect email or password."
export function FormMessage({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
      {children}
    </p>
  );
}
