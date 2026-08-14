import {
  Dumbbell,
  HeartHandshake,
  Shield,
  Flower2,
  Brain,
  Trophy,
  Sparkles,
  Users,
  MapPin,
  Phone,
  Instagram,
  type LucideIcon,
} from 'lucide-react';

export const ACADEMY = {
  name: 'Divine Academy of Karate & Yoga for Life',
  shortName: 'Divine Academy',
  tagline: 'Discipline. Confidence. Leadership. Excellence.',
  phone: '+91 97911 67500',
  phoneHref: 'tel:+919791167500',
  instagram: 'https://www.instagram.com/ranjithzzzz',
  instagramHandle: '@ranjithzzzz',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Branches', href: '#branches' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS = [
  { label: 'Active Students', value: 30, suffix: '+' },
  { label: 'Active Branches', value: 3, suffix: '' },
  { label: 'Expert Training', value: 100, suffix: '%' },
  { label: 'Personal Development', value: 15, suffix: '+' },
];

export const ABOUT_VALUES = [
  {
    icon: Shield,
    title: 'Discipline',
    desc: 'Building mental focus and self-control through structured martial arts practice.',
  },
  {
    icon: HeartHandshake,
    title: 'Respect',
    desc: 'Cultivating honor, humility, and courtesy toward instructors and peers.',
  },
  {
    icon: Brain,
    title: 'Confidence',
    desc: 'Developing inner strength and self-belief that extends beyond the dojo.',
  },
  {
    icon: Dumbbell,
    title: 'Physical Fitness',
    desc: 'Enhancing strength, flexibility, endurance, and overall body conditioning.',
  },
  {
    icon: Flower2,
    title: 'Character Building',
    desc: 'Shaping resilient, responsible, and well-rounded individuals.',
  },
  {
    icon: Sparkles,
    title: 'Self Defense',
    desc: 'Equipping students with practical skills for real-world personal safety.',
  },
] as { icon: LucideIcon; title: string; desc: string }[];

export const FEATURES = [
  {
    icon: Trophy,
    title: 'Experienced Training',
    desc: 'Expert instruction from seasoned martial artists with years of dedicated practice.',
  },
  {
    icon: Shield,
    title: 'Safe Learning Environment',
    desc: 'A secure, supportive space where every student can train with confidence.',
  },
  {
    icon: Users,
    title: 'Personal Attention',
    desc: 'Small class sizes ensure individual guidance for every student’s growth.',
  },
  {
    icon: Sparkles,
    title: 'Belt Progression System',
    desc: 'A clear, rewarding path from white belt to black belt with measurable milestones.',
  },
  {
    icon: Dumbbell,
    title: 'Physical Fitness Development',
    desc: 'Structured training that builds strength, agility, and lasting healthy habits.',
  },
  {
    icon: Brain,
    title: 'Self Confidence Building',
    desc: 'Every milestone earned translates into real, lasting self-assurance.',
  },
] as { icon: LucideIcon; title: string; desc: string }[];

export const PROGRAMS = [
  {
    icon: Dumbbell,
    title: 'Karate',
    desc: 'Develop discipline, strength, confidence, and authentic martial arts skills through traditional karate training.',
    image: 'https://images.pexels.com/photos/7988370/pexels-photo-7988370.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Discipline', 'Strength', 'Technique'],
  },
  {
    icon: Flower2,
    title: 'Yoga',
    desc: 'Improve flexibility, concentration, posture, and overall wellness through guided yoga and meditation practice.',
    image: 'https://images.pexels.com/photos/6648583/pexels-photo-6648583.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Flexibility', 'Mindfulness', 'Wellness'],
  },
  {
    icon: Shield,
    title: 'Self Defense',
    desc: 'Practical, effective techniques for personal safety, awareness, and the confidence to protect yourself.',
    image: 'https://images.pexels.com/photos/38759049/pexels-photo-38759049.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Safety', 'Awareness', 'Confidence'],
  },
  {
    icon: Dumbbell,
    title: 'Fitness Training',
    desc: 'Build strength, endurance, agility, and a healthy lifestyle through dynamic functional fitness training.',
    image: 'https://images.pexels.com/photos/6388452/pexels-photo-6388452.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Endurance', 'Agility', 'Lifestyle'],
  },
] as { icon: LucideIcon; title: string; desc: string; image: string; tags: string[] }[];

export const BELTS = [
  { name: 'White Belt', color: '#F5F5F5', desc: 'Beginning the journey' },
  { name: 'Yellow Belt', color: '#E8C766', desc: 'Building foundations' },
  { name: 'Orange Belt', color: '#E89141', desc: 'Developing technique' },
  { name: 'Green Belt', color: '#3FA852', desc: 'Growing skill' },
  { name: 'Blue Belt', color: '#3B82C4', desc: 'Refining mastery' },
  { name: 'Brown Belt', color: '#7A4A22', desc: 'Advanced practice' },
  { name: 'Black Belt', color: '#0B0B0B', desc: 'Achieving excellence' },
];

export const ACHIEVEMENTS = [
  { label: 'Active Students', value: 30, suffix: '+', icon: Users },
  { label: 'Active Branches', value: 3, suffix: '', icon: MapPin },
  { label: 'Training Programs', value: 5, suffix: '', icon: Dumbbell },
  { label: 'Strong Community', value: 100, suffix: '%', icon: HeartHandshake },
] as { label: string; value: number; suffix: string; icon: LucideIcon }[];

export const BRANCHES = [
  {
    name: 'Thiruvanmiyur Branch',
    address: 'Thiruvanmiyur, Chennai',
    mapLink: 'https://maps.app.goo.gl/sF2QMo34PC9WW5aA8',
    image: 'https://images.pexels.com/photos/7045594/pexels-photo-7045594.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Kottivakkam Branch',
    address: 'Kottivakkam, Chennai',
    mapLink: 'https://maps.app.goo.gl/cwSqKNpaZZrST5Jw6',
    image: 'https://images.pexels.com/photos/19437715/pexels-photo-19437715.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Triplicane Branch',
    address: 'Triplicane, Chennai',
    mapLink: 'https://maps.app.goo.gl/UFtoAQYwTVbTRdvW7',
    image: 'https://images.pexels.com/photos/7988766/pexels-photo-7988766.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export const GALLERY_IMAGES = [
  { src: 'https://images.pexels.com/photos/8038029/pexels-photo-8038029.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Karate training session', category: 'Karate Classes', span: 'tall' },
  { src: 'https://images.pexels.com/photos/6648583/pexels-photo-6648583.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Yoga meditation session', category: 'Yoga Sessions', span: 'normal' },
  { src: 'https://images.pexels.com/photos/19437725/pexels-photo-19437725.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Children in martial arts class', category: 'Training Sessions', span: 'normal' },
  { src: 'https://images.pexels.com/photos/10655504/pexels-photo-10655504.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Karate competition', category: 'Competitions', span: 'wide' },
  { src: 'https://images.pexels.com/photos/8038507/pexels-photo-8038507.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Belt promotion ceremony', category: 'Belt Promotions', span: 'normal' },
  { src: 'https://images.pexels.com/photos/38759049/pexels-photo-38759049.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Self defense training', category: 'Training Sessions', span: 'tall' },
  { src: 'https://images.pexels.com/photos/7045445/pexels-photo-7045445.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Martial arts event', category: 'Events', span: 'normal' },
  { src: 'https://images.pexels.com/photos/8042000/pexels-photo-8042000.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Instructor and student', category: 'Karate Classes', span: 'wide' },
  { src: 'https://images.pexels.com/photos/7988769/pexels-photo-7988769.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Kids martial arts practice', category: 'Training Sessions', span: 'normal' },
  { src: 'https://images.pexels.com/photos/6799564/pexels-photo-6799564.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Yoga studio session', category: 'Yoga Sessions', span: 'normal' },
  { src: 'https://images.pexels.com/photos/16206108/pexels-photo-16206108.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Young competitor', category: 'Competitions', span: 'tall' },
  { src: 'https://images.pexels.com/photos/6388452/pexels-photo-6388452.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Fitness training', category: 'Events', span: 'normal' },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Training Sessions',
  'Karate Classes',
  'Yoga Sessions',
  'Events',
  'Belt Promotions',
  'Competitions',
];

export const TESTIMONIALS = [
  {
    name: 'Lakshmi Narayanan',
    role: 'Parent of Student',
    rating: 5,
    image: 'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&w=400',
    quote: 'My son has grown so much in confidence and discipline since joining. The instructors are incredibly patient and skilled. Truly a life-changing academy.',
  },
  {
    name: 'Arjun Krishnan',
    role: 'Karate Student',
    rating: 5,
    image: 'https://images.pexels.com/photos/29615996/pexels-photo-29615996.png?auto=compress&cs=tinysrgb&w=400',
    quote: 'The training here is world-class. I went from a complete beginner to earning my brown belt. The journey has built my strength and self-belief.',
  },
  {
    name: 'Priya Subramanian',
    role: 'Parent',
    rating: 5,
    image: 'https://images.pexels.com/photos/36586364/pexels-photo-36586364.jpeg?auto=compress&cs=tinysrgb&w=400',
    quote: 'The yoga and self-defense programs are fantastic. My daughter looks forward to every class. The academy truly cares about each student.',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Adult Karate Participant',
    rating: 5,
    image: 'https://images.pexels.com/photos/35490803/pexels-photo-35490803.jpeg?auto=compress&cs=tinysrgb&w=400',
    quote: 'Started karate at 40 and it’s the best decision I made. The personal attention and structured belt system keep me motivated every week.',
  },
  {
    name: 'Deepa Venkat',
    role: 'Yoga Student',
    rating: 5,
    image: 'https://images.pexels.com/photos/30269649/pexels-photo-30269649.jpeg?auto=compress&cs=tinysrgb&w=400',
    quote: 'The yoga sessions have transformed my flexibility and mental clarity. A premium academy experience that goes beyond expectations.',
  },
  {
    name: 'Suresh Iyer',
    role: 'Parent of Student',
    rating: 5,
    image: 'https://images.pexels.com/photos/35490806/pexels-photo-35490806.jpeg?auto=compress&cs=tinysrgb&w=400',
    quote: 'Three branches and the same high standard everywhere. My kids love the discipline and respect they learn here. Highly recommended.',
  },
];

export const CONTACT_CARDS = [
  { icon: Phone, label: 'Phone', value: '+91 97911 67500', href: 'tel:+919791167500' },
  { icon: MapPin, label: 'Branches', value: 'Thiruvanmiyur · Kottivakkam · Triplicane', href: '#branches' },
  { icon: Instagram, label: 'Instagram', value: '@ranjithzzzz', href: 'https://www.instagram.com/ranjithzzzz' },
] as { icon: LucideIcon; label: string; value: string; href: string }[];

export const CTA_BUTTONS = [
  { label: 'Call Now', href: 'tel:+919791167500', primary: true },
  { label: 'Visit Branch', href: '#branches', primary: false },
  { label: 'Join Today', href: '#contact', primary: false },
];
