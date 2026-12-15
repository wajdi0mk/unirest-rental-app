// Used for the empty, "not found" and error states.
export function StatusMessage({ title, children }) {
  return (
    <div className="mx-auto max-w-md space-y-3 py-12 text-center">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="space-y-4 text-muted-foreground">{children}</div>
    </div>
  );
}
