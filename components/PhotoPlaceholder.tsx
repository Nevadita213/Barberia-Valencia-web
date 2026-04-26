export function PhotoPlaceholder({
  label,
  className = ""
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-white/10 bg-graphite ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(143,31,45,0.62),rgba(11,11,12,0.12)_34%,rgba(201,154,75,0.42))]" />
      <div className="absolute inset-0 opacity-25 [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_18px,rgba(255,255,255,0.2)_19px,rgba(255,255,255,0.2)_20px)]" />
      <div className="relative flex h-full min-h-48 items-end p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">
            Espacio para foto real
          </p>
          <p className="mt-2 font-display text-2xl uppercase leading-none text-cream">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}
