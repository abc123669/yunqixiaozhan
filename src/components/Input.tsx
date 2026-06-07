import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export function Input({
  label,
  error,
  fullWidth = true,
  className = '',
  ...props
}: InputProps) {
  const widthClass = fullWidth ? 'w-full' : '';
  const borderColor = error
    ? 'border-github-danger'
    : 'border-github-input-border focus:border-github-input-focus';

  return (
    <div className={`flex flex-col gap-1.5 ${widthClass} ${className}`}>
      {label && (
        <label className="text-sm text-github-text-secondary">{label}</label>
      )}
      <input
        className={`px-3 py-1.5 bg-github-input-bg ${borderColor} border rounded-radius text-github-text text-sm placeholder-github-text-tertiary focus:outline-none focus:shadow-[0_0_0_3px_rgba(88,166,255,0.3)] transition-colors`}
        {...props}
      />
      {error && <p className="text-xs text-github-danger">{error}</p>}
    </div>
  );
}