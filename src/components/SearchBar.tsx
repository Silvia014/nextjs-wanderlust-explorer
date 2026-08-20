"use client";

export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative w-full">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-ink-soft">
        ⌕
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search experiences by title…"
        aria-label="Search experiences by title"
        className="w-full rounded-full border border-line bg-paper-raised py-3 pl-11 pr-4 text-sm text-ink placeholder:text-ink-soft/70 shadow-sm outline-none transition-colors focus:border-gold-deep"
      />
    </div>
  );
}
