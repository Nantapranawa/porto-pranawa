import { type Project, type Education } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "ai-dashboard",
    title: "AI Analytics Dashboard",
    description: "A real-time data visualization platform powered by machine learning to predict market trends.",
    techStack: ["Next.js 15", "React 19", "Tailwind CSS", "Recharts"],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    featured: true,
    date: "2026-03-15",
  },
  {
    slug: "fintech-app",
    title: "Crypto Wallet App",
    description: "Secure and intuitive mobile-first cryptocurrency wallet with real-time portfolio tracking.",
    techStack: ["React Native", "TypeScript", "Zustand"],
    thumbnail: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=800",
    featured: true,
    date: "2025-11-20",
  },
  {
    slug: "ecommerce-platform",
    title: "Modern E-Commerce",
    description: "High-performance headless e-commerce storefront with immersive 3D product previews.",
    techStack: ["Next.js", "Framer Motion", "Three.js"],
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    featured: true,
    date: "2025-08-10",
  },
];

export function getProjects(featuredOnly = false): Project[] {
  if (featuredOnly) {
    return projects.filter((p) => p.featured);
  }
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const education: Education[] = [
  {
    id: "1",
    degree: "Master of Science in Computer Science",
    institution: "Stanford University",
    year: "2021 - 2023",
    description: "Specialized in Artificial Intelligence and Human-Computer Interaction.",
  },
  {
    id: "2",
    degree: "Bachelor of Science in Software Engineering",
    institution: "University of Technology",
    year: "2017 - 2021",
    description: "Graduated with First Class Honors. Core focus on scalable web architectures.",
  },
];
