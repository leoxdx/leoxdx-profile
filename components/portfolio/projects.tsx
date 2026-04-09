import { ArrowUpRight, Github } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const projects = [
  {
    title: "Landing Page Moderna",
    description: "Uma landing page responsiva e moderna utilizando HTML, CSS e JavaScript com animacoes suaves.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/images/project-1.jpg",
    github: "https://github.com/leoxdx",
    demo: "#",
  },
  {
    title: "Automacao com n8n",
    description: "Sistema de automacao para integracao entre diferentes plataformas e APIs.",
    tags: ["n8n", "API", "Automacao"],
    image: "/images/project-2.jpg",
    github: "https://github.com/leoxdx",
    demo: "#",
  },
  {
    title: "Dashboard Tailwind",
    description: "Dashboard administrativo construido com Tailwind CSS, focado em performance e acessibilidade.",
    tags: ["Tailwind CSS", "JavaScript", "PHP"],
    image: "/images/project-3.jpg",
    github: "https://github.com/leoxdx",
    demo: "#",
  },
]

export function Projects() {
  return (
    <section id="projetos" className="px-6 md:px-12 lg:px-24 py-24 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-mono text-primary tracking-wider uppercase mb-12">
          Projetos
        </h2>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={index}
              className="group relative rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 p-1"
                      aria-label="Ver no GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </Link>
                    <Link
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 p-1"
                      aria-label="Ver demo"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-mono text-primary bg-primary/10 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link
            href="https://github.com/leoxdx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-full text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200 font-mono text-sm"
          >
            <Github className="w-4 h-4" />
            <span>Ver mais projetos no GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
