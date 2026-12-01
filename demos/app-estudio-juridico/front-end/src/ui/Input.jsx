export function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  error,
  required = false,
  multiline = false,
  rows = 5,
}) {
  const baseClass =
    "w-full px-4 py-3 bg-theme-background border border-theme-border text-theme-text-primary rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-colors placeholder:text-theme-muted text-sm";

  const id = `field-${name}`;

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-theme-text-primary mb-2">
          {label}
          {required && " *"}
        </label>
      )}
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          className={`${baseClass} resize-none`}
          placeholder={placeholder}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className={baseClass}
          placeholder={placeholder}
        />
      )}
      {error && <p className="text-xs text-theme-error mt-1">{error}</p>}
    </div>
  );
}
