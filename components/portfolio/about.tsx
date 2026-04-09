import { Code, Zap, Bot, Search, BookOpen } from "lucide-react"

const aboutItems = [
  {
    icon: Code,
    text: "Especialista em Front-end (HTML, CSS, Tailwind)",
  },
  {
    icon: Zap,
    text: "Intermediário em JavaScript e consumo de APIs",
  },
  {
    icon: Bot,
    text: "Experiência com automações e integrações via n8n",
  },
  {
    icon: Search,
    text: "Atuação com web scraping e soluções criativas",
  },
  {
    icon: BookOpen,
    text: "Estudando PHP, MVC e arquitetura de sistemas",
  },
]

export function About() {
  return (
    <section id="sobre" className="px-6 md:px-12 lg:px-24 py-24 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-mono text-primary tracking-wider uppercase mb-8">
          Sobre mim
        </h2>
        
        <div className="space-y-6">
          {aboutItems.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 group"
            >
              <div className="p-2 rounded-md bg-secondary/50 text-primary group-hover:bg-primary/10 transition-colors duration-200">
                <item.icon className="w-4 h-4" />
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed group-hover:text-foreground transition-colors duration-200">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
