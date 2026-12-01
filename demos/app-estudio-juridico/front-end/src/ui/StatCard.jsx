export function StatCard({ value, label }) {
  return (
    <div className="bg-theme-surface border border-theme-border rounded-sm p-8 text-center hover:border-brand-gold/40 transition-colors group">
      <div className="font-serif text-4xl font-bold text-brand-gold mb-2 group-hover:scale-110 transition-transform">
        {value}
      </div>
      <div className="text-sm text-theme-text-secondary font-medium uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
}
