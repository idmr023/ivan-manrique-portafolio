export function Container({ children, className = "" }) {
  return (
    <div className={`max-w-7xl mx-auto px-6 ${className}`}>
      {children}
    </div>
  );
}

export function Section({ id, children, className = "", bg = "bg-theme-background" }) {
  return (
    <section id={id} className={`py-24 lg:py-32 ${bg} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
