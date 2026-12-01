export function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={`bg-theme-background border border-theme-border rounded-sm p-8 ${
        hover
          ? "hover:border-brand-gold/40 hover:shadow-lg hover:shadow-brand-gold/5 transition-all duration-300"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function IconBox({ children, className = "" }) {
  return (
    <div
      className={`text-brand-gold mb-5 group-hover:scale-110 transition-transform duration-300 inline-block ${className}`}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children }) {
  return (
    <h3 className="font-serif text-xl font-bold text-theme-text-primary mb-3">
      {children}
    </h3>
  );
}

export function CardText({ children }) {
  return (
    <p className="text-theme-text-secondary text-sm leading-relaxed">
      {children}
    </p>
  );
}
