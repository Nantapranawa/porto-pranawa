import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Porto Pranawa",
  description:
    "Learn more about Pranawa — a fullstack developer passionate about building modern, high-quality web applications.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto max-w-[1200px] px-6 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          About Me
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          This page is under construction. Check back soon.
        </p>
      </section>
    </main>
  );
}
