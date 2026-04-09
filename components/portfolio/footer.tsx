import Link from "next/link"
import { Github, Linkedin, Instagram, Mail } from "lucide-react"

const socialLinks = [
  { name: "GitHub", href: "https://github.com/leoxdx", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/in/leonardo-souza", icon: Linkedin },
  { name: "Instagram", href: "https://instagram.com/lms.souza", icon: Instagram },
  { name: "Email", href: "mailto:contato@leonardosouza.dev", icon: Mail },
]

export function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-12 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label={link.name}
              >
                <link.icon className="w-5 h-5" />
              </Link>
            ))}
          </div>
          
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Leonardo Souza. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
