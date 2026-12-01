const variants = {
  primary:
    "bg-brand-gold text-brand-navy hover:bg-brand-gold-hover",
  secondary:
    "border border-white/30 text-white hover:border-brand-gold hover:text-brand-gold",
  outline:
    "border border-brand-navy/20 dark:border-white/20 text-theme-text-primary hover:border-brand-gold hover:text-brand-gold",
  solid:
    "bg-brand-navy dark:bg-brand-gold dark:text-brand-navy text-white hover:bg-brand-navy-light dark:hover:bg-brand-gold-hover",
};

const sizes = {
  sm: "px-5 py-2.5 text-xs",
  md: "px-8 py-4 text-sm",
  lg: "px-10 py-5 text-base",
  full: "w-full py-4 text-sm",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  target,
  rel,
}) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-sm tracking-wide gap-2 transition-colors disabled:opacity-50";

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const anchorProps = { target, rel: rel || (target === "_blank" ? "noopener noreferrer" : undefined) };

  if (href) {
    return (
      <a href={href} className={cls} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}
