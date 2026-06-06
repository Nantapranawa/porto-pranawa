import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Porto Pranawa",
  description:
    "Get in touch with Pranawa. Send a message through the contact form for collaborations, opportunities, or just to say hello.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto max-w-[1200px] px-6 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          Contact
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Contact form coming soon. In the meantime, reach out via social media.
        </p>
      </section>
    </main>
  );
}
