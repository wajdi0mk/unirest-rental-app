export function Loading({ text }) {
  return (
    <p role="status" className="py-12 text-center text-muted-foreground motion-safe:animate-pulse">
      {text}
    </p>
  );
}
