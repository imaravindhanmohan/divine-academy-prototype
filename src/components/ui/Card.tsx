import { ReactNode } from 'react';
import { cn } from '@/utils';

interface Props {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = false, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'glass-card rounded-2xl p-5',
        hover && 'hover:border-gold/30 transition-all duration-300 cursor-pointer',
        className,
      )}
    >
      {children}
    </div>
  );
}
