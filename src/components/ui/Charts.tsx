import { ReactNode } from 'react';
import { cn } from '@/utils';

// Simple SVG-based chart components - no external library needed

interface BarChartProps {
  data: { label: string; value: number; color?: string }[];
  height?: number;
  max?: number;
  className?: string;
}

export function BarChart({ data, height = 200, max, className }: BarChartProps) {
  const maxVal = max ?? Math.max(...data.map((d) => d.value), 1);
  const barWidth = 100 / (data.length * 1.5);

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-end justify-around gap-2" style={{ height }}>
        {data.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-2 flex-1 max-w-[60px]">
            <div className="text-xs text-gray-400 font-medium">{d.value}</div>
            <div className="w-full rounded-t-md transition-all duration-500 hover:opacity-80" style={{
              height: `${(d.value / maxVal) * (height - 40)}px`,
              minHeight: '4px',
              background: d.color || 'linear-gradient(to top, #D4AF37, #F5D67A)',
            }} />
            <div className="text-[10px] text-gray-500 text-center truncate w-full" title={d.label}>{d.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface LineChartProps {
  data: { label: string; value: number }[];
  height?: number;
  className?: string;
}

export function LineChart({ data, height = 200, className }: LineChartProps) {
  if (data.length < 2) {
    return <div className="text-center text-gray-500 py-8 text-sm">Not enough data for chart</div>;
  }
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const minVal = Math.min(...data.map((d) => d.value), 0);
  const range = maxVal - minVal || 1;
  const width = 100;
  const points = data.map((d, i) => ({
    x: (i / (data.length - 1)) * width,
    y: height - 30 - ((d.value - minVal) / range) * (height - 50),
  }));
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${path} L ${width} ${height - 30} L 0 ${height - 30} Z`;

  return (
    <div className={cn('w-full', className)}>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" preserveAspectRatio="none" style={{ height }}>
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#lineGrad)" />
        <path d={path} fill="none" stroke="#D4AF37" strokeWidth="0.5" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="0.8" fill="#F5D67A" stroke="#0A0A0A" strokeWidth="0.3" />
        ))}
      </svg>
      <div className="flex justify-between mt-1 px-1">
        {data.map((d, i) => (
          <span key={i} className="text-[10px] text-gray-500">{d.label}</span>
        ))}
      </div>
    </div>
  );
}

interface DonutChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
  className?: string;
}

export function DonutChart({ data, size = 180, className }: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0);
  if (total === 0) return <div className="text-center text-gray-500 py-8 text-sm">No data</div>;
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className={cn('flex items-center gap-6', className)}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="#1E1E1E" strokeWidth="12" />
          {data.map((d, i) => {
            const pct = d.value / total;
            const dash = pct * circumference;
            const el = (
              <circle
                key={i}
                cx="50" cy="50" r={radius} fill="none"
                stroke={d.color} strokeWidth="12"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-offset}
              />
            );
            offset += dash;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gold-light">{total}</span>
          <span className="text-xs text-gray-500">Total</span>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="text-gray-300">{d.label}</span>
            <span className="text-gray-500 ml-auto">{d.value} ({Math.round((d.value / total) * 100)}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  accent?: string;
}

export function StatCard({ label, value, icon, trend, accent = '#D4AF37' }: StatCardProps) {
  return (
    <div className="glass-card rounded-2xl p-5 hover:border-gold/30 transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          {trend && <p className="text-xs text-green-400 mt-1">{trend}</p>}
        </div>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${accent}20`, color: accent }}>
          {icon}
        </div>
      </div>
    </div>
  );
}
