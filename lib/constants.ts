/**
 * Site-wide constants for Porto Pranawa portfolio.
 */

export const SITE_CONFIG = {
  name: "Pranawa",
  title: "Porto Pranawa — Fullstack Developer Portfolio",
  description:
    "Premium portfolio showcasing projects, skills, and experience of Pranawa — a fullstack developer passionate about building modern web applications.",
  url: "https://portopranawa.vercel.app",
  locale: "en_US",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/pranawa",
  linkedin: "https://linkedin.com/in/pranawa",
  twitter: "https://twitter.com/pranawa",
  email: "mailto:hello@pranawa.dev",
} as const;
