export type Program = {
  name: string;
  category: string;
  description: string;
  duration: string;
  level: string;
  benefits: string[];
  image: string;
  icon: string;
};

export const programs: Program[] = [
  {
    name: "Strength Lab",
    category: "Strength Training",
    description: "Progressive barbell work built around your numbers, technique, and recovery.",
    duration: "50 min",
    level: "All levels",
    benefits: ["Build full-body strength", "Coach-led technique", "Progress you can measure"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1100&q=85",
    icon: "01",
  },
  {
    name: "Hypertrophy",
    category: "Muscle Building",
    description: "Smart volume, deliberate tempo, and expert programming for lasting muscle.",
    duration: "60 min",
    level: "Intermediate",
    benefits: ["Structured split training", "Form-first coaching", "Strength and size"],
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1100&q=85",
    icon: "02",
  },
  {
    name: "Engine Room",
    category: "Cardio Training",
    description: "Intervals and athletic circuits that make every minute count.",
    duration: "45 min",
    level: "All levels",
    benefits: ["Improve stamina", "Low-impact options", "Team energy"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1100&q=85",
    icon: "03",
  },
  {
    name: "Metabolic Reset",
    category: "Weight Loss",
    description: "A balanced mix of resistance work and conditioning for a stronger routine.",
    duration: "45 min",
    level: "All levels",
    benefits: ["Build consistent habits", "Scalable intensity", "Coach-led sessions"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1100&q=85",
    icon: "04",
  },
  {
    name: "Cross Training",
    category: "CrossFit",
    description: "Move with confidence through varied strength, skill, and conditioning blocks.",
    duration: "55 min",
    level: "Intermediate",
    benefits: ["Train athletic movement", "Fresh sessions daily", "Community driven"],
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1100&q=85",
    icon: "05",
  },
  {
    name: "One-to-One",
    category: "Personal Training",
    description: "A dedicated coach and an individual plan shaped around your goals.",
    duration: "50 min",
    level: "Personalized",
    benefits: ["Private coaching", "Personal training plan", "Flexible schedule"],
    image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1100&q=85",
    icon: "06",
  },
  {
    name: "Mobility & Core",
    category: "Functional Fitness",
    description: "Build control, range of motion, and a resilient foundation for every lift.",
    duration: "40 min",
    level: "All levels",
    benefits: ["Move more freely", "Improve stability", "Recover with intent"],
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1100&q=85",
    icon: "07",
  },
  {
    name: "Box & Burn",
    category: "Weight Training",
    description: "A technical, high-energy boxing workout with strength intervals.",
    duration: "50 min",
    level: "All levels",
    benefits: ["Learn boxing basics", "Build cardio fitness", "Release some energy"],
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1100&q=85",
    icon: "08",
  },
];

export type Plan = {
  name: string;
  duration: string;
  price: number;
  popular?: boolean;
  description: string;
};

export const plans: Plan[] = [
  {
    name: "Monthly",
    duration: "1 month",
    price: 1800,
    description: "One-month gym membership package.",
  },
  {
    name: "Quarterly",
    duration: "3 months",
    price: 4000,
    description: "Three-month gym membership package.",
  },
  {
    name: "Half Yearly",
    duration: "6 months",
    price: 7000,
    description: "Six-month gym membership package.",
  },
  {
    name: "Yearly (Annual)",
    duration: "12 months",
    price: 10000,
    description: "Annual gym membership package.",
  },
];

export const personalTrainingRates = [
  { name: "General one-person PT", group: "1 person", price: 4000 },
  { name: "Group five-person PT", group: "5 people", price: 2000 },
];

export type Trainer = {
  name: string;
  role: string;
  experience: string;
  certifications: string;
  bio: string;
  image: string;
};

export const trainers: Trainer[] = [
  {
    name: "Jordan Hayes",
    role: "Strength & conditioning",
    experience: "10 years coaching",
    certifications: "NSCA-CSCS · USAW L2",
    bio: "Jordan turns complex training into confident, repeatable habits. His sessions pair thoughtful programming with a sharp eye for technique.",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Amara Cole",
    role: "Performance coach",
    experience: "8 years coaching",
    certifications: "NASM-CPT · Precision Nutrition L1",
    bio: "Amara helps people build strength that carries into everyday life. Expect clear coaching, practical progressions, and plenty of encouragement.",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Mateo Rivera",
    role: "Mobility & athletic development",
    experience: "7 years coaching",
    certifications: "FRCms · CF-L2",
    bio: "Mateo brings a movement-first approach to performance. He makes mobility work feel purposeful and helps members train with confidence.",
    image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=85",
  },
];

export const gallery = [
  {
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    tag: "CONSISTENCY",
    title: "Maya found her rhythm",
    description: "A sample story about making training a steady part of a busy week.",
  },
  {
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=85",
    tag: "STRENGTH",
    title: "Alex kept showing up",
    description: "A demo member spotlight celebrating patient, coach-guided progress.",
  },
  {
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85",
    tag: "COMMUNITY",
    title: "Sam found their people",
    description: "A sample story about finding a welcoming crew and a new routine.",
  },
  {
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85",
    tag: "CONFIDENCE",
    title: "Taylor moved with confidence",
    description: "A demo member moment about celebrating personal milestones.",
  },
];

export const timetable = [
  { day: "Monday", time: "06:30", title: "Strength foundations", coach: "Jordan", type: "Strength", length: "50 min" },
  { day: "Monday", time: "08:00", title: "Mobility & core", coach: "Mateo", type: "Recovery", length: "40 min" },
  { day: "Monday", time: "18:00", title: "Engine room", coach: "Amara", type: "Conditioning", length: "45 min" },
  { day: "Tuesday", time: "07:00", title: "Hypertrophy club", coach: "Jordan", type: "Strength", length: "60 min" },
  { day: "Tuesday", time: "17:30", title: "Box & burn", coach: "Amara", type: "Conditioning", length: "50 min" },
  { day: "Wednesday", time: "06:30", title: "Cross training", coach: "Mateo", type: "Functional", length: "55 min" },
  { day: "Wednesday", time: "18:00", title: "Strength foundations", coach: "Jordan", type: "Strength", length: "50 min" },
  { day: "Thursday", time: "07:00", title: "Mobility & core", coach: "Mateo", type: "Recovery", length: "40 min" },
  { day: "Thursday", time: "18:00", title: "Engine room", coach: "Amara", type: "Conditioning", length: "45 min" },
  { day: "Friday", time: "06:30", title: "Hypertrophy club", coach: "Jordan", type: "Strength", length: "60 min" },
  { day: "Friday", time: "17:30", title: "Cross training", coach: "Mateo", type: "Functional", length: "55 min" },
  { day: "Saturday", time: "09:00", title: "Community circuit", coach: "Amara", type: "Functional", length: "50 min" },
  { day: "Saturday", time: "10:30", title: "Box & burn", coach: "Jordan", type: "Conditioning", length: "50 min" },
];

export const demoNote = "Illustrative demo content — update these profiles, schedules, and prices for your club.";
