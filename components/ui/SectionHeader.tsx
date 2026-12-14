interface SectionHeaderProps {
  number: string;
  label: string;
  note?: string;
  className?: string;
}

export default function SectionHeader({
  number,
  label,
  note,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`border-t border-line pt-5 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <span className="mono-label">
          ({number}) {label}
        </span>
        {note ? <span className="mono-label text-mut">{note}</span> : null}
      </div>
    </div>
  );
}