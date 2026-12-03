import { ReactNode } from 'react';
import { cn } from '@/utils';

interface Props {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Tab({ children, active, onClick, className }: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap',
        active
          ? 'bg-gold/15 text-gold border border-gold/30'
          : 'text-gray-400 hover:text-gold hover:bg-white/5',
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Tabs({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex gap-2 flex-wrap', className)}>
      {children}
    </div>
  );
}
