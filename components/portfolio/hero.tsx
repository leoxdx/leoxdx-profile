"use client"

import { Github, Linkedin, Instagram, Mail, MapPin, ArrowDown } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/leoxdx",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/leonardo-souza",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/lms.souza",
    icon: Instagram,
  },
  {
    name: "Email",
    href: "mailto:contato@leonardosouza.dev",
    icon: Mail,
  },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                             linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* Floating Dots */}
        <div className="absolute top-20 right-20 w-2 h-2 bg-primary/50 rounded-full animate-float" />
        <div className="absolute top-40 right-40 w-1.5 h-1.5 bg-primary/30 rounded-full animate-float delay-500" />
        <div className="absolute bottom-40 right-60 w-2 h-2 bg-primary/40 rounded-full animate-float delay-1000" />
        <div className="absolute top-60 left-20 w-1 h-1 bg-primary/30 rounded-full animate-float delay-700" />
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 max-w-6xl mx-auto w-full">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <p className="text-primary font-mono text-sm tracking-wider mb-4 animate-fade-in">
            Ola, eu sou
          </p>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-tight text-balance animate-fade-in-up">
            Leonardo Souza
          </h1>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-medium mb-6 animate-fade-in-up delay-100">
            Desenvolvedor Web | Front-end & Automacoes
          </h2>
          
          <div className="flex items-center gap-2 text-muted-foreground mb-8 justify-center lg:justify-start animate-fade-in-up delay-200">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Brasil</span>
          </div>
          
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mb-12 animate-fade-in-up delay-300 mx-auto lg:mx-0">
            Sou um desenvolvedor com foco em criar interfaces modernas e funcionais, 
            alem de construir automacoes e integracoes inteligentes. Tenho dominio em 
            tecnologias front-end e sigo evoluindo minha base full-stack com PHP e 
            logica de back-end.
          </p>
          
          <div className="flex items-center gap-6 mb-12 justify-center lg:justify-start animate-fade-in-up delay-400">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200"
                aria-label={link.name}
              >
                <link.icon className="w-5 h-5" />
              </Link>
            ))}
          </div>
          
          <Link
            href="#sobre"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 animate-fade-in-up delay-500"
          >
            <span>Saiba mais</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </Link>
        </div>

        {/* Profile Photo */}
        <div className="relative animate-fade-in-up delay-200">
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl scale-110 animate-pulse" />
          
          {/* Rotating Ring */}
          <div className="absolute -inset-4 rounded-full border border-primary/20 animate-spin-slow" />
          <div className="absolute -inset-8 rounded-full border border-primary/10 animate-spin-slower" />
          
          {/* Photo Container */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden ring-2 ring-primary/50 ring-offset-4 ring-offset-background">
            <Image
              src="/images/profile.png"
              alt="Leonardo Souza - Desenvolvedor Web"
              fill
              className="object-cover"
              priority
            />
          </div>
          
          {/* Status Badge */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-card/90 backdrop-blur-sm border border-border px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-foreground">Disponivel</span>
          </div>
        </div>
      </div>
    </section>
  )
}
