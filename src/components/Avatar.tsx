interface AvatarProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function Avatar({ src, alt, size = 'md', className = '' }: AvatarProps) {
  const sizes: Record<string, string> = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-20 h-20',
  };
  const sizeClass = sizes[size];
  const srcOrDefault = src || 'https://api.dicebear.com/9.x/identicon/svg?seed=user';

  return (
    <img
      src={srcOrDefault}
      alt={alt}
      className={`${sizeClass} rounded-full object-cover border border-github-border ${className}`}
    />
  );
}