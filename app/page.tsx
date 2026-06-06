import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { getProjects, education } from "@/data/projects";

export default function Home() {
  const projects = getProjects(true);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 text-center overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[128px] -z-10 mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px] -z-10 mix-blend-screen" />

        <FadeIn delay={0.1} direction="up" className="max-w-3xl flex flex-col items-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-sm font-medium text-zinc-300 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            Available for new opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Building interfaces that{" "}
            <span className="text-gradient">feel right.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
            I&apos;m Pranawa, a design engineer specializing in building premium, accessible, and highly interactive web experiences using Next.js and React.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <Button variant="gradient" size="lg" className="rounded-full">
              View Projects
            </Button>
            <Button variant="outline" size="lg" className="rounded-full bg-zinc-950/50 border-zinc-800 text-zinc-300">
              Get in Touch
            </Button>
          </div>
        </FadeIn>
      </section>

      {/* Projects Section */}
      <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto w-full">
        <FadeIn direction="up">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Selected Work</h2>
              <p className="text-zinc-400">A showcase of my recent projects and experiments.</p>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={0.1 + index * 0.1} direction="up">
              <a 
                href={`/projects/${project.slug}`} 
                className="group flex flex-col rounded-2xl bg-zinc-900/40 border border-zinc-800/50 overflow-hidden hover:border-zinc-700 transition-all duration-300 active:scale-[0.98]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-zinc-400 text-sm mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span 
                        key={tech} 
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-zinc-800/50 text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto w-full border-t border-zinc-800/50">
        <FadeIn direction="up" className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Education & Experience</h2>
          <p className="text-zinc-400">My academic background and professional journey.</p>
        </FadeIn>

        <div className="space-y-12">
          {education.map((item, index) => (
            <FadeIn key={item.id} delay={0.1 + index * 0.1} direction="left">
              <div className="relative pl-8 md:pl-0">
                <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                  <div className="hidden md:block text-zinc-500 text-sm pt-1">
                    {item.year}
                  </div>
                  <div className="md:col-span-3 border-l-2 border-zinc-800 pl-6 md:pl-8 relative pb-8">
                    {/* Timeline dot */}
                    <div className="absolute w-3 h-3 bg-zinc-400 rounded-full -left-[7px] top-1.5 shadow-[0_0_0_4px_#0a0a0a]" />
                    
                    <div className="md:hidden text-zinc-500 text-sm mb-2">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-semibold text-zinc-100 mb-1">{item.degree}</h3>
                    <div className="text-emerald-400 font-medium mb-4">{item.institution}</div>
                    <p className="text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-500 text-sm border-t border-zinc-800/50 mt-12">
        <p>© {new Date().getFullYear()} Pranawa. Built with Next.js & Framer Motion.</p>
      </footer>
    </div>
  );
}
