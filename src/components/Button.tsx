import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-radius font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants: Record<Variant, string> = {
    primary:
      'bg-github-btn-primary text-github-btn-primary-text hover:bg-github-btn-primary-hover',
    secondary:
      'bg-github-btn-default text-github-btn-default-text border border-github-border hover:bg-github-btn-default-hover',
    danger:
      'bg-github-btn-danger text-white hover:bg-github-btn-danger-hover',
    outline:
      'border border-github-border text-github-text hover:bg-github-bg-overlay bg-transparent',
    ghost: 'text-github-text-secondary hover:text-github-text hover:bg-github-bg-overlay',
  };

  const sizes: Record<Size, string> = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-sm',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}