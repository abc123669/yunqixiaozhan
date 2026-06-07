import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  className?: string;
}

export function Tag({ children, className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs text-github-text-link bg-github-accent-bg border border-github-accent/20 ${className}`}
    >
      {children}
    </span>
  );
}