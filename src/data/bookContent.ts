import type { LucideIcon } from 'lucide-react';
import {
  BookOpenText,
  CheckCircle2,
  HandHeart,
  Heart,
  Lightbulb,
  MapPinned,
  PenLine,
  Sparkles,
  Sprout,
} from 'lucide-react';

export type NavLink = {
  label: string;
  href: string;
};

export type ContentCard = {
  title: string;
  body: string;
  icon: LucideIcon;
};

export type ProgressItem = {
  title: string;
  description: string;
  status: 'completed' | 'pending';
};

export const pdfFileName = 'QURAN LIGHT FOR THE HEAR.pdf';
export const pdfPath = `/${pdfFileName}`;

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Progress', href: '#progress' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Reader', href: '#reader' },
];

export const aboutCards: ContentCard[] = [
  {
    title: 'Plain Meaning',
    body: 'Every verse is explained in simple English so the message can settle gently in the heart.',
    icon: BookOpenText,
  },
  {
    title: 'Key Lessons',
    body: 'The guidance is gathered into clear lessons for faith, character, patience, gratitude, and worship.',
    icon: Lightbulb,
  },
  {
    title: 'Step-by-Step Application',
    body: 'Each reflection moves from knowledge into action, helping the reader live the Qur’an day by day.',
    icon: PenLine,
  },
  {
    title: 'Real-World Scenario',
    body: 'Everyday situations make the ayah feel near: family, choices, hardship, forgiveness, and trust in Allah.',
    icon: MapPinned,
  },
  {
    title: 'Dua',
    body: 'The reflection ends by turning understanding into humble prayer, hope, and return to Allah.',
    icon: HandHeart,
  },
];

export const progressItems: ProgressItem[] = [
  {
    title: 'Introduction',
    description: 'How This Book was Written and Why',
    status: 'completed',
  },
  {
    title: 'Surah Al-Fatihah',
    description: '1:1–1:7',
    status: 'completed',
  },
  {
    title: 'Surah Al-Baqarah',
    description: '2:1–2:20 — Three Categories of People',
    status: 'completed',
  },
  {
    title: 'Surah Al-Baqarah',
    description: '2:21–2:29 — Proof of Belief in Allah and His Messenger',
    status: 'completed',
  },
  {
    title: 'Surah Al-Baqarah',
    description: '2:30–2:39 — Beginning of Humanity and Duties',
    status: 'pending',
  },
  {
    title: 'Surah Al-Baqarah',
    description: '2:40–2:141 — Remaining Juz 1 content',
    status: 'pending',
  },
];

export const highlightCards: ContentCard[] = [
  {
    title: 'Begin with Allah',
    body: 'Start everything with Allah, and every step becomes blessed.',
    icon: Sparkles,
  },
  {
    title: 'Guidance for the Heart',
    body: 'The Qur’an is not only read by the tongue, but lived by the heart.',
    icon: Heart,
  },
  {
    title: 'Daily-Life Reflection',
    body: 'Every ayah teaches a way to think, act, forgive, trust, and return to Allah.',
    icon: Sprout,
  },
  {
    title: 'Dua and Hope',
    body: 'Each reflection ends by turning knowledge into prayer.',
    icon: CheckCircle2,
  },
];
