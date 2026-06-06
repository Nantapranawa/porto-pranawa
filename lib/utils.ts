import { type ClassValue, clsx } from "clsx";

/**
 * Utility function to conditionally join class names.
 * Uses clsx for conditional classes.
 * 
 * @example
 * cn("base-class", isActive && "active-class", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Format a date string to a human-readable format.
 * @param date - ISO date string or Date object
 * @param options - Intl.DateTimeFormatOptions
 */
export function formatDate(
  date: string | Date,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  }
): string {
  return new Intl.DateTimeFormat("en-US", options).format(
    typeof date === "string" ? new Date(date) : date
  );
}
