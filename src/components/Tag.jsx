export default function Tag({ children }) {
  return (
    <div className="tag mb-[22px] flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.14em] before:h-[3px] before:w-[34px] before:bg-[var(--gold)] before:content-['']">
      {children}
    </div>
  );
}
