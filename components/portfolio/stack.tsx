const frontendStack = [
  { name: "HTML5", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
  { name: "CSS3", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { name: "Tailwind CSS", color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" },
  { name: "JavaScript", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
]

const backendStack = [
  { name: "PHP", color: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30" },
  { name: "n8n", color: "bg-rose-500/20 text-rose-400 border-rose-500/30" },
  { name: "Git", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
]

export function Stack() {
  return (
    <section id="stack" className="px-6 md:px-12 lg:px-24 py-24 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-mono text-primary tracking-wider uppercase mb-12">
          Stack Principal
        </h2>
        
        <div className="space-y-12">
          <div>
            <h3 className="text-foreground font-medium mb-6 text-lg">
              Front-end
            </h3>
            <div className="flex flex-wrap gap-3">
              {frontendStack.map((tech) => (
                <span
                  key={tech.name}
                  className={`px-4 py-2 rounded-md text-sm font-mono border ${tech.color} transition-transform duration-200 hover:scale-105`}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-foreground font-medium mb-6 text-lg">
              Back-end & Automação
            </h3>
            <div className="flex flex-wrap gap-3">
              {backendStack.map((tech) => (
                <span
                  key={tech.name}
                  className={`px-4 py-2 rounded-md text-sm font-mono border ${tech.color} transition-transform duration-200 hover:scale-105`}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
