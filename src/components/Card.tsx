import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, className = '', hoverable = false }: CardProps) {
  const base = 'bg-github-card border border-github-border rounded-radius-lg';
  const hover = hoverable
    ? 'hover:bg-github-card-hover transition-colors cursor-pointer'
    : '';
  return (
    <div className={`${base} ${hover} ${className}`}>{children}</div>
  );
}