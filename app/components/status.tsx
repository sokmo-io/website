/** The dot of the state "In development". */
export function Dot() {
  return <span className="size-1.75 flex-none rounded-full bg-warn" aria-hidden="true" />;
}

export function InDevelopment() {
  return (
    <span className="inline-flex items-center gap-2">
      <Dot /> In development
    </span>
  );
}
