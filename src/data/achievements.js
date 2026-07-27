import {
  Award,
  Trophy,
  Code2,
  GraduationCap,
  Briefcase,
  Medal,
} from "lucide-react";

export const achievements = [
  {
    id: 1,
    title: "FFE Scholarship",
    description:
      "Awarded Foundation For Excellence Scholarship for academic performance.",
    year: "2023",
    icon: Award,
    color: "text-yellow-400",
  },

  {
    id: 2,
    title: "Oracle Cloud Certified",
    description:
      "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional.",
    year: "2025",
    icon: Trophy,
    color: "text-cyan-400",
  },

  {
    id: 3,
    title: "Gen AI Internship",
    description:
      "Successfully completed a Generative AI Internship.",
    year: "2025",
    icon: Briefcase,
    color: "text-purple-400",
  },

  {
    id: 4,
    title: "Coding Journey",
    description:
      "Actively solving DSA problems on coding platforms.",
    year: "2026",
    icon: Code2,
    color: "text-green-400",
  },

  {
    id: 5,
    title: "Technical Projects",
    description:
      "Built multiple python, React, and Machine Learning projects.",
    year: "2026",
    icon: Medal,
    color: "text-pink-400",
  },
];