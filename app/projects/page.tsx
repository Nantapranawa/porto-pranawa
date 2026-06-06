import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects — Porto Pranawa",
  description:
    "Explore the portfolio of projects built by Pranawa — showcasing fullstack web applications with modern technologies.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto max-w-[1200px] px-6 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          Projects
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          A curated collection of projects. More coming soon.
        </p>
      </section>
    </main>
  );
}
