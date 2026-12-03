export type Role = 'master' | 'instructor' | 'student';

export type StudentStatus = 'active' | 'inactive';

export type BeltColor =
  | 'White'
  | 'Yellow'
  | 'Orange'
  | 'Green'
  | 'Blue'
  | 'Purple'
  | 'Brown 4'
  | 'Brown 3'
  | 'Brown 2'
  | 'Brown 1'
  | 'Black 1';

export const BELTS: BeltColor[] = [
  'White',
  'Yellow',
  'Orange',
  'Green',
  'Blue',
  'Purple',
  'Brown 4',
  'Brown 3',
  'Brown 2',
  'Brown 1',
  'Black 1',
];

export interface User {
  id: string;
  username: string;
  password: string;
  role: Role;
  studentId?: string; // for instructor/student roles, link to student record
  branchId?: string; // for instructors
}

export interface Student {
  id: string; // DK001
  photo: string; // data URL or empty
  fullName: string;
  gender: 'male' | 'female' | 'other';
  dob: string;
  parentName: string;
  parentContact: string;
  alternateContact: string;
  email: string;
  address: string;
  branchId: string;
  joiningDate: string;
  currentBelt: BeltColor;
  notes: string;
  status: StudentStatus;
  isPromotedToInstructor?: boolean;
  createdAt: string;
}

export interface BeltHistory {
  id: string;
  studentId: string;
  fromBelt: BeltColor | 'None';
  toBelt: BeltColor;
  date: string;
  note?: string;
}

export interface Branch {
  id: string;
  name: string;
  instructorId?: string; // student id of instructor
  address: string;
  contact: string;
  schedule: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  branchId: string;
  date: string; // YYYY-MM-DD
  status: 'present' | 'absent';
  markedBy: string;
}

export interface ScoreRecord {
  id: string;
  studentId: string;
  date: string;
  attendance: number; // max 5
  technique: number; // max 2
  discipline: number; // max 1
  effort: number; // max 1
  fitness: number; // max 1
  total: number;
  note?: string;
}

export interface GalleryItem {
  id: string;
  url: string; // data URL
  category: string;
  caption: string;
  uploadedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface Certificate {
  id: string;
  studentId: string;
  type: 'participation' | 'achievement' | 'belt_promotion';
  title: string;
  date: string;
  belt?: BeltColor;
}

export interface Notification {
  id: string;
  message: string;
  type: 'student' | 'belt' | 'attendance' | 'instructor' | 'branch' | 'gallery' | 'score';
  read: boolean;
  createdAt: string;
}

export interface CMSContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutHistory: string;
  aboutMission: string;
  aboutVision: string;
  aboutPhilosophy: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  ageGroups: string;
  image: string;
  category: 'karate' | 'yoga' | 'fitness';
}
