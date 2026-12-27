import type { ComponentProps, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-none no-underline select-none ' +
  'transition-[background-color,border-color,color,transform] duration-150 ease-out ' +
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus ' +
  'disabled:pointer-events-none aria-disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-ink hover:bg-accent-hover hover:text-accent-ink hover:-translate-y-px active:translate-y-0 ' +
    'disabled:bg-surface-2 disabled:text-[var(--stone-600)] aria-disabled:bg-surface-2 aria-disabled:text-[var(--stone-600)]',
  secondary:
    'border border-line-strong text-fg bg-transparent hover:border-fg hover:bg-surface-2 hover:text-fg active:bg-surface ' +
    'disabled:border-line disabled:text-[var(--stone-600)]',
  ghost: 'text-fg hover:bg-surface-2 hover:text-fg disabled:text-[var(--stone-600)]',
};

const sizes: Record<Size, string> = {
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-12 px-6 text-[0.9375rem]',
};

export function buttonClasses(variant: Variant = 'primary', size: Size = 'lg', extra = '') {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

function Content({ children, icon, loading }: { children: ReactNode; icon?: IconName; loading?: boolean }) {
  return (
    <>
      {loading && (
        <span
          aria-hidden="true"
          className="size-3.5 animate-spin rounded-full border-2 border-current border-e-transparent"
        />
      )}
      <span>{children}</span>
      {icon && !loading && <Icon name={icon} size={18} />}
    </>
  );
}

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  loading?: boolean;
};

export function Button({ variant, size, icon, loading, className = '', children, disabled, ...rest }: ButtonProps) {
  return (
    <button
      className={buttonClasses(variant, size, className)}
      disabled={disabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      <Content icon={icon} loading={loading}>
        {children}
      </Content>
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  className?: string;
};

/** Internal, locale-aware link styled as a button */
export function ButtonLink({ variant, size, icon, className = '', children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...rest}>
      <Content icon={icon}>{children}</Content>
    </Link>
  );
}

/** External link styled as a button (e.g. booking provider) */
export function ButtonAnchor({
  variant,
  size,
  icon = 'external',
  className = '',
  children,
  newTabLabel,
  ...rest
}: ComponentProps<'a'> & { variant?: Variant; size?: Size; icon?: IconName; newTabLabel?: string }) {
  return (
    <a className={buttonClasses(variant, size, className)} target="_blank" rel="noopener noreferrer" {...rest}>
      <Content icon={icon}>
        {children}
        {newTabLabel && <span className="sr-only"> ({newTabLabel})</span>}
      </Content>
    </a>
  );
}
