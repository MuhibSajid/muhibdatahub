export function SectionHeading({
  title,
  note,
}: {
  title: string;
  note?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <h2 className="text-balance text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.05] tracking-tight">
        {title}
      </h2>
      {note ? (
        <p className="max-w-xs text-sm text-muted-foreground">{note}</p>
      ) : null}
    </div>
  );
}