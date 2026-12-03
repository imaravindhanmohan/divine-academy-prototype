const PREFIX = 'dakyl_';

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, data: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(data));
  } catch (e) {
    console.error('Storage save failed', e);
  }
}

export function genId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function nextStudentId(existing: string[]): string {
  const max = existing.reduce((m, id) => {
    const n = parseInt(id.replace(/^DK/, ''), 10);
    return isNaN(n) ? m : Math.max(m, n);
  }, 0);
  return `DK${String(max + 1).padStart(3, '0')}`;
}
