import { ReactNode } from 'react';
import { cn } from '@/utils';
import { BeltColor } from '@/types';
import { beltColorHex } from '@/utils';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'gold' | 'info';

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-white/10 text-gray-300',
  success: 'bg-green-900/30 text-green-400 border border-green-800/40',
  warning: 'bg-yellow-900/30 text-yellow-400 border border-yellow-800/40',
  danger: 'bg-red-900/30 text-red-400 border border-red-800/40',
  gold: 'bg-gold/15 text-gold border border-gold/30',
  info: 'bg-blue-900/30 text-blue-400 border border-blue-800/40',
};

export function Badge({
  children, variant = 'default', className,
}: { children: ReactNode; variant?: BadgeVariant; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium', variantClasses[variant], className)}>
      {children}
    </span>
  );
}

export function BeltBadge({ belt, className }: { belt: BeltColor; className?: string }) {
  const hex = beltColorHex(belt);
  const isDark = belt === 'Black 1' || belt.startsWith('Brown');
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border', className)}
      style={{
        backgroundColor: `${hex}25`,
        color: isDark ? '#F5D67A' : hex,
        borderColor: `${hex}50`,
      }}
    >
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: hex }} />
      {belt}
    </span>
  );
}
