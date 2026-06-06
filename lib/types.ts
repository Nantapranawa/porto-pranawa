/**
 * Shared TypeScript types and interfaces for Porto Pranawa.
 */

/** Represents a portfolio project */
export interface Project {
  /** URL-friendly identifier */
  slug: string;
  /** Display title */
  title: string;
  /** Short description for cards */
  description: string;
  /** Detailed content (MDX or HTML) */
  content?: string;
  /** Tech stack used */
  techStack: string[];
  /** Path to thumbnail image */
  thumbnail: string;
  /** Additional gallery images */
  images?: string[];
  /** Live demo URL */
  liveUrl?: string;
  /** Source code URL */
  githubUrl?: string;
  /** Whether this is a featured/highlighted project */
  featured?: boolean;
  /** Date the project was completed */
  date: string;
}

/** Contact form submission data */
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

/** API response wrapper */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

/** Navigation link */
export interface NavLink {
  label: string;
  href: string;
}

/** Social media link */
export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  description: string;
}
