import { Student, AttendanceRecord, ScoreRecord, BeltColor, BELTS } from '@/types';

export function calcAge(dob: string): number {
  const d = new Date(dob);
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export function beltColorHex(belt: BeltColor): string {
  const map: Record<BeltColor, string> = {
    White: '#E8E8E8',
    Yellow: '#F5D67A',
    Orange: '#E8852E',
    Green: '#3CB371',
    Blue: '#4A90D9',
    Purple: '#8B5CF6',
    'Brown 4': '#8B6914',
    'Brown 3': '#7A5A12',
    'Brown 2': '#6B4F10',
    'Brown 1': '#5C440E',
    'Black 1': '#1A1A1A',
  };
  return map[belt];
}

export function beltOrder(belt: BeltColor): number {
  return BELTS.indexOf(belt);
}

export function nextBelt(belt: BeltColor): BeltColor | null {
  const idx = BELTS.indexOf(belt);
  return idx < BELTS.length - 1 ? BELTS[idx + 1] : null;
}

export function attendancePercentage(records: AttendanceRecord[]): number {
  if (!records.length) return 0;
  const present = records.filter((r) => r.status === 'present').length;
  return Math.round((present / records.length) * 100);
}

export function avgScore(records: ScoreRecord[]): number {
  if (!records.length) return 0;
  return records.reduce((s, r) => s + r.total, 0) / records.length;
}

export function formatDate(d: string): string {
  return new Date(d).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function cn(...classes: (string | false | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function exportToCSV(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map((r) =>
      headers.map((h) => {
        const val = r[h];
        const s = val === null || val === undefined ? '' : String(val);
        return s.includes(',') ? `"${s.replace(/"/g, '""')}"` : s;
      }).join(','),
    ),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return parts[0]?.slice(0, 2).toUpperCase() || '?';
}

export function monthName(month: number): string {
  return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month];
}
