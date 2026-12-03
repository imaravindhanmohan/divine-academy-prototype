import { ReactNode } from 'react';
import { cn } from '@/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface Props {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  title?: string;
}

const variants: Record<Variant, string> = {
  primary: 'bg-gradient-to-r from-[#D4AF37] to-[#F5D67A] text-black font-semibold hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-shadow',
  secondary: 'glass text-gold border border-gold/30 hover:border-gold/60 transition-colors',
  ghost: 'text-gray-400 hover:text-gold hover:bg-white/5 transition-colors',
  danger: 'bg-red-900/30 text-red-400 border border-red-800/50 hover:bg-red-900/50 transition-colors',
};

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-lg',
  lg: 'px-7 py-3 text-base rounded-xl',
};

export function Button({
  children, variant = 'primary', size = 'md', className, type = 'button',
  onClick, disabled, title,
}: Props) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </button>
  );
}
