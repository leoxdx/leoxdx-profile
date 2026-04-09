import { Github, Linkedin, Instagram, Mail, ArrowUpRight } from "lucide-react"
import Link from "next/link"

const contactLinks = [
  {
    name: "GitHub",
    username: "leoxdx",
    href: "https://github.com/leoxdx",
    icon: Github,
  },
  {
    name: "LinkedIn",
    username: "Leonardo Souza",
    href: "https://linkedin.com/in/leonardo-souza",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    username: "@lms.souza",
    href: "https://instagram.com/lms.souza",
    icon: Instagram,
  },
  {
    name: "Email",
    username: "contato@leonardosouza.dev",
    href: "mailto:contato@leonardosouza.dev",
    icon: Mail,
  },
]

export function Contact() {
  return (
    <section id="contato" className="px-6 md:px-12 lg:px-24 py-24 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-mono text-primary tracking-wider uppercase mb-8">
          Contato
        </h2>
        
        <p className="text-2xl md:text-3xl text-foreground font-medium mb-12 max-w-xl leading-relaxed text-balance">
          Quer conversar sobre um projeto ou apenas dizer olá? Estou sempre disponível.
        </p>
        
        <div className="grid gap-4 sm:grid-cols-2">
          {contactLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-md bg-secondary/50 text-primary group-hover:bg-primary/10 transition-colors duration-200">
                  <link.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{link.name}</p>
                  <p className="text-foreground font-medium">{link.username}</p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-200" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
