export function SectionHeader({ label, title, accent, subtitle }) {
  return (
    <div className="text-center">
      {label && (
        <span className="text-brand-gold text-sm tracking-[0.2em] uppercase font-medium">
          {label}
        </span>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-theme-text-primary mt-4 mb-4">
        {title}{" "}
        {accent && <span className="text-brand-gold">{accent}</span>}
      </h2>
      {subtitle && (
        <p className="text-theme-text-secondary max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
