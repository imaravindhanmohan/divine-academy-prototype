import {
  Student,
  Branch,
  AttendanceRecord,
  ScoreRecord,
  GalleryItem,
  Testimonial,
  Certificate,
  Notification,
  CMSContent,
  Program,
  User,
  BeltHistory,
} from '@/types';

export const seedUsers: User[] = [
  {
    id: 'u-master',
    username: 'master',
    password: 'master123',
    role: 'master',
  },
];

export const seedBranches: Branch[] = [
  {
    id: 'b-thiruvanmiyur',
    name: 'Thiruvanmiyur',
    address: '12, 1st Cross Street, Thiruvanmiyur, Chennai, Tamil Nadu 600041',
    contact: '+91 98400 12345',
    schedule: 'Wednesday 6:00 PM - 8:00 PM, Saturday 6:00 AM - 8:00 AM',
  },
  {
    id: 'b-kottivakkam',
    name: 'Kottivakkam',
    address: '8, Beach Road, Kottivakkam, Chennai, Tamil Nadu 600041',
    contact: '+91 98400 23456',
    schedule: 'Wednesday 6:30 PM - 8:30 PM, Saturday 6:30 AM - 8:30 AM',
  },
  {
    id: 'b-triplicane',
    name: 'Triplicane',
    address: '45, Triplicane High Road, Chennai, Tamil Nadu 600005',
    contact: '+91 98400 34567',
    schedule: 'Wednesday 7:00 PM - 9:00 PM, Saturday 7:00 AM - 9:00 AM',
  },
];

export const seedStudents: Student[] = [
  {
    id: 'DK001',
    photo: '',
    fullName: 'Arjun Suresh',
    gender: 'male',
    dob: '2015-04-12',
    parentName: 'Suresh Kumar',
    parentContact: '+91 90000 11111',
    alternateContact: '+91 90000 22222',
    email: 'suresh.kumar@example.com',
    address: '14, 2nd Street, Thiruvanmiyur, Chennai',
    branchId: 'b-thiruvanmiyur',
    joiningDate: '2023-06-01',
    currentBelt: 'Orange',
    notes: 'Quick learner, good focus.',
    status: 'active',
    createdAt: '2023-06-01T00:00:00Z',
  },
  {
    id: 'DK002',
    photo: '',
    fullName: 'Deepika Ramesh',
    gender: 'female',
    dob: '2014-09-23',
    parentName: 'Ramesh Iyer',
    parentContact: '+91 90000 33333',
    alternateContact: '',
    email: 'ramesh.iyer@example.com',
    address: '22, Beach Road, Kottivakkam, Chennai',
    branchId: 'b-kottivakkam',
    joiningDate: '2022-11-15',
    currentBelt: 'Blue',
    notes: 'Excellent technique and discipline.',
    status: 'active',
    createdAt: '2022-11-15T00:00:00Z',
  },
  {
    id: 'DK003',
    photo: '',
    fullName: 'Vignesh Senthil',
    gender: 'male',
    dob: '2012-01-30',
    parentName: 'Senthil Raj',
    parentContact: '+91 90000 44444',
    alternateContact: '+91 90000 55555',
    email: 'senthil.raj@example.com',
    address: '50, High Road, Triplicane, Chennai',
    branchId: 'b-triplicane',
    joiningDate: '2021-03-10',
    currentBelt: 'Brown 3',
    notes: 'Senior student, disciplined.',
    status: 'active',
    createdAt: '2021-03-10T00:00:00Z',
  },
  {
    id: 'DK004',
    photo: '',
    fullName: 'Lakshmi Venkat',
    gender: 'female',
    dob: '2016-07-08',
    parentName: 'Venkat Subramani',
    parentContact: '+91 90000 66666',
    alternateContact: '',
    email: 'venkat.s@example.com',
    address: '5, Temple Street, Thiruvanmiyur, Chennai',
    branchId: 'b-thiruvanmiyur',
    joiningDate: '2024-01-20',
    currentBelt: 'White',
    notes: '',
    status: 'active',
    createdAt: '2024-01-20T00:00:00Z',
  },
  {
    id: 'DK005',
    photo: '',
    fullName: 'Karthik Manoj',
    gender: 'male',
    dob: '2013-12-15',
    parentName: 'Manoj Prabhu',
    parentContact: '+91 90000 77777',
    alternateContact: '+91 90000 88888',
    email: 'manoj.prabhu@example.com',
    address: '18, Sea View, Kottivakkam, Chennai',
    branchId: 'b-kottivakkam',
    joiningDate: '2022-08-05',
    currentBelt: 'Green',
    notes: 'Strong in kata.',
    status: 'active',
    createdAt: '2022-08-05T00:00:00Z',
  },
  {
    id: 'DK006',
    photo: '',
    fullName: 'Priya Anand',
    gender: 'female',
    dob: '2010-05-20',
    parentName: 'Anand Krishnan',
    parentContact: '+91 90000 99999',
    alternateContact: '',
    email: 'anand.k@example.com',
    address: '30, Mosque Street, Triplicane, Chennai',
    branchId: 'b-triplicane',
    joiningDate: '2020-09-01',
    currentBelt: 'Brown 1',
    notes: 'Senior, eligible for instructor promotion.',
    status: 'active',
    createdAt: '2020-09-01T00:00:00Z',
  },
];

export const seedBeltHistory: BeltHistory[] = [
  { id: 'bh1', studentId: 'DK001', fromBelt: 'None', toBelt: 'White', date: '2023-06-01' },
  { id: 'bh2', studentId: 'DK001', fromBelt: 'White', toBelt: 'Yellow', date: '2023-09-01' },
  { id: 'bh3', studentId: 'DK001', fromBelt: 'Yellow', toBelt: 'Orange', date: '2024-01-01' },
  { id: 'bh4', studentId: 'DK002', fromBelt: 'None', toBelt: 'White', date: '2022-11-15' },
  { id: 'bh5', studentId: 'DK002', fromBelt: 'White', toBelt: 'Yellow', date: '2023-02-15' },
  { id: 'bh6', studentId: 'DK002', fromBelt: 'Yellow', toBelt: 'Orange', date: '2023-06-15' },
  { id: 'bh7', studentId: 'DK002', fromBelt: 'Orange', toBelt: 'Green', date: '2023-10-15' },
  { id: 'bh8', studentId: 'DK002', fromBelt: 'Green', toBelt: 'Blue', date: '2024-02-15' },
  { id: 'bh9', studentId: 'DK006', fromBelt: 'None', toBelt: 'White', date: '2020-09-01' },
  { id: 'bh10', studentId: 'DK006', fromBelt: 'Brown 2', toBelt: 'Brown 1', date: '2024-05-01' },
];

// Generate attendance for last 8 classes
function genAttendance(): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const dates = [
    '2024-07-31', '2024-08-03', '2024-08-07', '2024-08-10',
    '2024-08-14', '2024-08-17', '2024-08-21', '2024-08-24',
  ];
  let id = 1;
  for (const student of seedStudents) {
    for (const date of dates) {
      const present = Math.random() > 0.2;
      records.push({
        id: `att-${id++}`,
        studentId: student.id,
        branchId: student.branchId,
        date,
        status: present ? 'present' : 'absent',
        markedBy: 'u-master',
      });
    }
  }
  return records;
}

export const seedAttendance: AttendanceRecord[] = genAttendance();

export const seedScores: ScoreRecord[] = [
  { id: 'sc1', studentId: 'DK001', date: '2024-08-24', attendance: 5, technique: 2, discipline: 1, effort: 1, fitness: 1, total: 10 },
  { id: 'sc2', studentId: 'DK002', date: '2024-08-24', attendance: 4, technique: 2, discipline: 1, effort: 1, fitness: 1, total: 9 },
  { id: 'sc3', studentId: 'DK003', date: '2024-08-24', attendance: 5, technique: 2, discipline: 1, effort: 0, fitness: 1, total: 9 },
  { id: 'sc4', studentId: 'DK005', date: '2024-08-24', attendance: 3, technique: 1, discipline: 1, effort: 1, fitness: 0, total: 6 },
  { id: 'sc5', studentId: 'DK006', date: '2024-08-24', attendance: 5, technique: 2, discipline: 1, effort: 1, fitness: 1, total: 10 },
  { id: 'sc6', studentId: 'DK001', date: '2024-08-17', attendance: 4, technique: 1, discipline: 1, effort: 1, fitness: 1, total: 8 },
  { id: 'sc7', studentId: 'DK002', date: '2024-08-17', attendance: 5, technique: 2, discipline: 1, effort: 1, fitness: 0, total: 9 },
  { id: 'sc8', studentId: 'DK003', date: '2024-08-17', attendance: 5, technique: 2, discipline: 1, effort: 1, fitness: 1, total: 10 },
];

export const seedGallery: GalleryItem[] = [];

export const seedTestimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Suresh Kumar',
    role: 'Parent',
    content: 'My son has grown tremendously in discipline and confidence since joining Divine Academy. The instructors are exceptional.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Ramesh Iyer',
    role: 'Parent',
    content: 'The best karate academy in Chennai. The belt progression system keeps children motivated and focused.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Anand Krishnan',
    role: 'Parent',
    content: 'Both karate and yoga under one roof. My daughter has improved physically and mentally. Highly recommended.',
    rating: 5,
  },
];

export const seedCertificates: Certificate[] = [
  { id: 'cert1', studentId: 'DK001', type: 'belt_promotion', title: 'Orange Belt Promotion', date: '2024-01-01', belt: 'Orange' },
  { id: 'cert2', studentId: 'DK002', type: 'belt_promotion', title: 'Blue Belt Promotion', date: '2024-02-15', belt: 'Blue' },
  { id: 'cert3', studentId: 'DK003', type: 'achievement', title: 'Best Technique Award', date: '2024-06-15' },
];

export const seedNotifications: Notification[] = [
  { id: 'n1', message: 'New student Lakshmi Venkat joined Thiruvanmiyur branch', type: 'student', read: false, createdAt: '2024-01-20T00:00:00Z' },
  { id: 'n2', message: 'DK002 Deepika Ramesh promoted to Blue belt', type: 'belt', read: false, createdAt: '2024-02-15T00:00:00Z' },
  { id: 'n3', message: 'Attendance marked for 24 Aug 2024', type: 'attendance', read: true, createdAt: '2024-08-24T00:00:00Z' },
];

export const seedCMS: CMSContent = {
  heroTitle: 'Divine Academy of Karate & Yoga for Life',
  heroSubtitle: 'Master the art of discipline, strength, and inner peace. Transform your life through traditional karate and yoga training.',
  aboutHistory: 'Founded with a vision to blend the ancient traditions of karate and yoga, Divine Academy has been shaping champions and calm minds for over a decade. What began as a single dojo in Thiruvanmiyur has grown into a respected academy with three branches across Chennai.',
  aboutMission: 'To empower every student with physical strength, mental clarity, and spiritual growth through authentic martial arts and yoga education.',
  aboutVision: 'To be the most trusted academy where karate and yoga converge, creating well-rounded individuals who excel in discipline, confidence, and character.',
  aboutPhilosophy: 'We believe true martial arts mastery extends beyond the dojo. It is a way of life that cultivates respect, perseverance, and harmony between body and mind.',
  contactPhone: '+91 98400 12345',
  contactEmail: 'info@divineacademy.in',
  contactAddress: '12, 1st Cross Street, Thiruvanmiyur, Chennai, Tamil Nadu 600041',
};

export const seedPrograms: Program[] = [
  {
    id: 'p-karate',
    title: 'Karate',
    description: 'Traditional Shotokan karate training focusing on kihon (basics), kata (forms), and kumite (sparring). Build strength, speed, and self-defense skills through structured belt progression.',
    benefits: ['Self-defense skills', 'Physical fitness', 'Mental discipline', 'Confidence building'],
    ageGroups: '5 years and above',
    image: '',
    category: 'karate',
  },
  {
    id: 'p-yoga',
    title: 'Yoga',
    description: 'Holistic yoga practice combining asanas, pranayama, and meditation. Improve flexibility, balance, and inner peace in a calm, supportive environment.',
    benefits: ['Flexibility & balance', 'Stress relief', 'Better posture', 'Mental clarity'],
    ageGroups: 'All ages welcome',
    image: '',
    category: 'yoga',
  },
  {
    id: 'p-kids',
    title: 'Kids Classes',
    description: 'Specially designed classes for children that combine karate fundamentals with fun activities. Focus on discipline, coordination, and character development.',
    benefits: ['Character building', 'Motor skills', 'Social skills', 'Fun learning'],
    ageGroups: '5 - 12 years',
    image: '',
    category: 'karate',
  },
  {
    id: 'p-adults',
    title: 'Adults Classes',
    description: 'Comprehensive training for adults covering advanced karate techniques, fitness conditioning, and self-defense. Suitable for beginners and experienced practitioners.',
    benefits: ['Full-body workout', 'Stress management', 'Self-defense', 'Community'],
    ageGroups: '13 years and above',
    image: '',
    category: 'karate',
  },
  {
    id: 'p-fitness',
    title: 'Fitness Training',
    description: 'Conditioning and fitness training that complements martial arts practice. Includes strength training, cardio, flexibility, and endurance work.',
    benefits: ['Strength & endurance', 'Weight management', 'Cardio health', 'Performance boost'],
    ageGroups: 'All ages welcome',
    image: '',
    category: 'fitness',
  },
];
