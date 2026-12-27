import type { ComponentProps, ReactNode } from 'react';

/**
 * Form fields with label, hint and error wired for screen readers:
 * the control gets aria-describedby (hint + error) and aria-invalid; errors use role="alert"
 * only on submit summaries, so field errors are announced via describedby without double reading.
 */
type FieldShellProps = {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  requiredLabel?: string;
  optionalLabel?: string;
  children: ReactNode;
  className?: string;
};

export function FieldShell({
  id,
  label,
  hint,
  error,
  required,
  requiredLabel,
  optionalLabel,
  children,
  className = '',
}: FieldShellProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
        {required && requiredLabel && (
          <span className="ms-1 text-muted">
            <span aria-hidden="true">{'*'}</span>
            <span className="sr-only">{` (${requiredLabel})`}</span>
          </span>
        )}
        {!required && optionalLabel && <span className="ms-2 text-xs font-normal text-muted">{optionalLabel}</span>}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export const controlClasses =
  'w-full min-h-12 rounded-[var(--radius-md)] border bg-surface px-3.5 text-[1rem] text-fg ' +
  'placeholder:text-muted transition-colors duration-150 ' +
  'hover:border-fg focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus focus-visible:border-fg ' +
  'disabled:cursor-not-allowed disabled:opacity-60 ';

export function describedBy(id: string, hint?: unknown, error?: unknown) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined;
}

export function Input({
  id,
  invalid,
  hasHint,
  className = '',
  ...rest
}: ComponentProps<'input'> & { id: string; invalid?: boolean; hasHint?: boolean }) {
  return (
    <input
      id={id}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy(id, hasHint, invalid)}
      className={`${controlClasses} ${invalid ? 'border-error' : 'border-line-strong'} ${className}`}
      {...rest}
    />
  );
}

export function Textarea({
  id,
  invalid,
  hasHint,
  className = '',
  ...rest
}: ComponentProps<'textarea'> & { id: string; invalid?: boolean; hasHint?: boolean }) {
  return (
    <textarea
      id={id}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy(id, hasHint, invalid)}
      className={`${controlClasses} min-h-36 py-3 leading-relaxed ${invalid ? 'border-error' : 'border-line-strong'} ${className}`}
      {...rest}
    />
  );
}

export function Select({
  id,
  invalid,
  hasHint,
  className = '',
  children,
  ...rest
}: ComponentProps<'select'> & { id: string; invalid?: boolean; hasHint?: boolean }) {
  return (
    <div className="relative">
      <select
        id={id}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy(id, hasHint, invalid)}
        className={`${controlClasses} appearance-none pe-10 ${invalid ? 'border-error' : 'border-line-strong'} ${className}`}
        {...rest}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

export function Checkbox({
  id,
  label,
  invalid,
  error,
  ...rest
}: Omit<ComponentProps<'input'>, 'type'> & { id: string; label: ReactNode; invalid?: boolean; error?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-line-strong accent-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          {...rest}
        />
        <label htmlFor={id} className="text-sm text-muted">
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="ms-8 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
