import {
  Student, Branch, AttendanceRecord, ScoreRecord, GalleryItem,
  Testimonial, Certificate, Notification, CMSContent, Program, User, BeltHistory, BeltColor,
} from '@/types';
import { load, save, genId, nextStudentId } from './storage';
import {
  seedStudents, seedBranches, seedAttendance, seedScores, seedGallery,
  seedTestimonials, seedCertificates, seedNotifications, seedCMS, seedPrograms, seedUsers, seedBeltHistory,
} from '@/data/seed';

const KEYS = {
  users: 'users', students: 'students', branches: 'branches', attendance: 'attendance',
  scores: 'scores', gallery: 'gallery', testimonials: 'testimonials', certificates: 'certificates',
  notifications: 'notifications', cms: 'cms', programs: 'programs', beltHistory: 'beltHistory',
};

function initIfEmpty<T>(key: string, seed: T): T {
  const existing = load<T>(key, seed);
  save(key, existing);
  return existing;
}

export function initAllData() {
  const demoDataVersion = 'v2';

  if (localStorage.getItem('dakyl_demo_data_version') !== demoDataVersion) {
    save(KEYS.students, seedStudents);
    save(KEYS.branches, seedBranches);
    save(KEYS.attendance, seedAttendance);
    save(KEYS.scores, seedScores);
    save(KEYS.beltHistory, seedBeltHistory);
    save(KEYS.certificates, seedCertificates);
    save(KEYS.notifications, seedNotifications);

    localStorage.setItem('dakyl_demo_data_version', demoDataVersion);
  }

  initIfEmpty(KEYS.users, seedUsers);
  initIfEmpty(KEYS.students, seedStudents);
  initIfEmpty(KEYS.branches, seedBranches);
  initIfEmpty(KEYS.attendance, seedAttendance);
  initIfEmpty(KEYS.scores, seedScores);
  initIfEmpty(KEYS.gallery, seedGallery);
  initIfEmpty(KEYS.testimonials, seedTestimonials);
  initIfEmpty(KEYS.certificates, seedCertificates);
  initIfEmpty(KEYS.notifications, seedNotifications);
  initIfEmpty(KEYS.cms, seedCMS);
  initIfEmpty(KEYS.programs, seedPrograms);
  initIfEmpty(KEYS.beltHistory, seedBeltHistory);
}

// ---------- Users ----------
export const userService = {
  getAll: () => load<User[]>(KEYS.users, seedUsers),
  save: (u: User[]) => save(KEYS.users, u),
  authenticate: (username: string, password: string): User | null => {
    return load<User[]>(KEYS.users, seedUsers).find(
      (u) => u.username === username && u.password === password,
    ) || null;
  },
  add: (u: Omit<User, 'id'>) => {
    const all = load<User[]>(KEYS.users, seedUsers);
    const user = { ...u, id: genId('u') };
    all.push(user);
    save(KEYS.users, all);
    return user;
  },
};

// ---------- Students ----------
export const studentService = {
  getAll: () => load<Student[]>(KEYS.students, seedStudents),
  save: (s: Student[]) => save(KEYS.students, s),
  getById: (id: string) => load<Student[]>(KEYS.students, seedStudents).find((s) => s.id === id),
  getByBranch: (branchId: string) => load<Student[]>(KEYS.students, seedStudents).filter((s) => s.branchId === branchId),
  add: (s: Omit<Student, 'id' | 'createdAt'>) => {
    const all = load<Student[]>(KEYS.students, seedStudents);
    const student: Student = { ...s, id: nextStudentId(all.map((x) => x.id)), createdAt: new Date().toISOString() };
    all.push(student);
    save(KEYS.students, all);
    return student;
  },
  update: (id: string, patch: Partial<Student>) => {
    const all = load<Student[]>(KEYS.students, seedStudents);
    const idx = all.findIndex((s) => s.id === id);
    if (idx >= 0) {
      all[idx] = { ...all[idx], ...patch };
      save(KEYS.students, all);
      return all[idx];
    }
    return null;
  },
  remove: (id: string) => {
    const all = load<Student[]>(KEYS.students, seedStudents).filter((s) => s.id !== id);
    save(KEYS.students, all);
  },
  promoteBelt: (id: string, newBelt: BeltColor, note?: string) => {
    const all = load<Student[]>(KEYS.students, seedStudents);
    const idx = all.findIndex((s) => s.id === id);
    if (idx < 0) return null;
    const oldBelt = all[idx].currentBelt;
    all[idx].currentBelt = newBelt;
    save(KEYS.students, all);
    // belt history
    const hist = load<BeltHistory[]>(KEYS.beltHistory, seedBeltHistory);
    hist.push({
      id: genId('bh'), studentId: id, fromBelt: oldBelt, toBelt: newBelt,
      date: new Date().toISOString().slice(0, 10), note,
    });
    save(KEYS.beltHistory, hist);
    // certificate
    const certs = load<Certificate[]>(KEYS.certificates, seedCertificates);
    certs.push({
      id: genId('cert'), studentId: id, type: 'belt_promotion',
      title: `${newBelt} Belt Promotion`, date: new Date().toISOString().slice(0, 10), belt: newBelt,
    });
    save(KEYS.certificates, certs);
    return all[idx];
  },
  getBeltHistory: (studentId: string) =>
    load<BeltHistory[]>(KEYS.beltHistory, seedBeltHistory)
      .filter((h) => h.studentId === studentId)
      .sort((a, b) => a.date.localeCompare(b.date)),
};

// ---------- Branches ----------
export const branchService = {
  getAll: () => load<Branch[]>(KEYS.branches, seedBranches),
  save: (b: Branch[]) => save(KEYS.branches, b),
  getById: (id: string) => load<Branch[]>(KEYS.branches, seedBranches).find((b) => b.id === id),
  add: (b: Omit<Branch, 'id'>) => {
    const all = load<Branch[]>(KEYS.branches, seedBranches);
    const branch = { ...b, id: genId('b') };
    all.push(branch);
    save(KEYS.branches, all);
    return branch;
  },
  update: (id: string, patch: Partial<Branch>) => {
    const all = load<Branch[]>(KEYS.branches, seedBranches);
    const idx = all.findIndex((b) => b.id === id);
    if (idx >= 0) {
      all[idx] = { ...all[idx], ...patch };
      save(KEYS.branches, all);
      return all[idx];
    }
    return null;
  },
  remove: (id: string) => {
    const all = load<Branch[]>(KEYS.branches, seedBranches).filter((b) => b.id !== id);
    save(KEYS.branches, all);
  },
};

// ---------- Attendance ----------
export const attendanceService = {
  getAll: () => load<AttendanceRecord[]>(KEYS.attendance, seedAttendance),
  save: (a: AttendanceRecord[]) => save(KEYS.attendance, a),
  getByDate: (date: string) =>
    load<AttendanceRecord[]>(KEYS.attendance, seedAttendance).filter((a) => a.date === date),
  getByStudent: (studentId: string) =>
    load<AttendanceRecord[]>(KEYS.attendance, seedAttendance).filter((a) => a.studentId === studentId),
  getByBranch: (branchId: string) =>
    load<AttendanceRecord[]>(KEYS.attendance, seedAttendance).filter((a) => a.branchId === branchId),
  mark: (studentId: string, branchId: string, date: string, status: 'present' | 'absent', markedBy: string) => {
    const all = load<AttendanceRecord[]>(KEYS.attendance, seedAttendance);
    const existing = all.find((a) => a.studentId === studentId && a.date === date);
    if (existing) {
      existing.status = status;
      existing.markedBy = markedBy;
    } else {
      all.push({ id: genId('att'), studentId, branchId, date, status, markedBy });
    }
    save(KEYS.attendance, all);
  },
  bulkMark: (records: { studentId: string; branchId: string; status: 'present' | 'absent' }[], date: string, markedBy: string) => {
    const all = load<AttendanceRecord[]>(KEYS.attendance, seedAttendance);
    for (const r of records) {
      const existing = all.find((a) => a.studentId === r.studentId && a.date === date);
      if (existing) {
        existing.status = r.status;
        existing.markedBy = markedBy;
      } else {
        all.push({ id: genId('att'), studentId: r.studentId, branchId: r.branchId, date, status: r.status, markedBy });
      }
    }
    save(KEYS.attendance, all);
  },
};

// ---------- Scores ----------
export const scoreService = {
  getAll: () => load<ScoreRecord[]>(KEYS.scores, seedScores),
  save: (s: ScoreRecord[]) => save(KEYS.scores, s),
  getByStudent: (studentId: string) =>
    load<ScoreRecord[]>(KEYS.scores, seedScores).filter((s) => s.studentId === studentId),
  add: (s: Omit<ScoreRecord, 'id' | 'total'>) => {
    const all = load<ScoreRecord[]>(KEYS.scores, seedScores);
    const total = s.attendance + s.technique + s.discipline + s.effort + s.fitness;
    const record: ScoreRecord = { ...s, id: genId('sc'), total };
    all.push(record);
    save(KEYS.scores, all);
    return record;
  },
  remove: (id: string) => {
    save(KEYS.scores, load<ScoreRecord[]>(KEYS.scores, seedScores).filter((s) => s.id !== id));
  },
};

// ---------- Gallery ----------
export const galleryService = {
  getAll: () => load<GalleryItem[]>(KEYS.gallery, seedGallery),
  add: (g: Omit<GalleryItem, 'id' | 'uploadedAt'>) => {
    const all = load<GalleryItem[]>(KEYS.gallery, seedGallery);
    const item = { ...g, id: genId('g'), uploadedAt: new Date().toISOString() };
    all.push(item);
    save(KEYS.gallery, all);
    return item;
  },
  remove: (id: string) => {
    save(KEYS.gallery, load<GalleryItem[]>(KEYS.gallery, seedGallery).filter((g) => g.id !== id));
  },
};

// ---------- Testimonials ----------
export const testimonialService = {
  getAll: () => load<Testimonial[]>(KEYS.testimonials, seedTestimonials),
  save: (t: Testimonial[]) => save(KEYS.testimonials, t),
  add: (t: Omit<Testimonial, 'id'>) => {
    const all = load<Testimonial[]>(KEYS.testimonials, seedTestimonials);
    all.push({ ...t, id: genId('t') });
    save(KEYS.testimonials, all);
  },
  remove: (id: string) => {
    save(KEYS.testimonials, load<Testimonial[]>(KEYS.testimonials, seedTestimonials).filter((t) => t.id !== id));
  },
};

// ---------- Certificates ----------
export const certificateService = {
  getAll: () => load<Certificate[]>(KEYS.certificates, seedCertificates),
  getByStudent: (studentId: string) =>
    load<Certificate[]>(KEYS.certificates, seedCertificates).filter((c) => c.studentId === studentId),
  add: (c: Omit<Certificate, 'id'>) => {
    const all = load<Certificate[]>(KEYS.certificates, seedCertificates);
    all.push({ ...c, id: genId('cert') });
    save(KEYS.certificates, all);
  },
};

// ---------- Notifications ----------
export const notificationService = {
  getAll: () => load<Notification[]>(KEYS.notifications, seedNotifications),
  add: (message: string, type: Notification['type']) => {
    const all = load<Notification[]>(KEYS.notifications, seedNotifications);
    all.unshift({ id: genId('n'), message, type, read: false, createdAt: new Date().toISOString() });
    save(KEYS.notifications, all);
  },
  markRead: (id: string) => {
    const all = load<Notification[]>(KEYS.notifications, seedNotifications);
    const n = all.find((x) => x.id === id);
    if (n) n.read = true;
    save(KEYS.notifications, all);
  },
  markAllRead: () => {
    const all = load<Notification[]>(KEYS.notifications, seedNotifications);
    all.forEach((n) => (n.read = true));
    save(KEYS.notifications, all);
  },
};

// ---------- CMS ----------
export const cmsService = {
  get: () => load<CMSContent>(KEYS.cms, seedCMS),
  save: (c: CMSContent) => save(KEYS.cms, c),
};

// ---------- Programs ----------
export const programService = {
  getAll: () => load<Program[]>(KEYS.programs, seedPrograms),
  save: (p: Program[]) => save(KEYS.programs, p),
};
