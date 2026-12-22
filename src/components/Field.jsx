/** Labelled input, select or textarea with an inline error message. */
export default function Field({ label, name, as: Tag = 'input', error, required, className = '', children, ...props }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={props.id} className="text-sm font-medium">
        {label}{required && <span className="text-rose-deep"> *</span>}
      </label>
      <Tag name={name} aria-required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${props.id}-error` : undefined} className="field" {...props}>
        {children}
      </Tag>
      {error && <p id={`${props.id}-error`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}
