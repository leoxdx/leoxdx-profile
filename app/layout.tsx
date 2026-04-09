import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  title: 'Leonardo Souza | Desenvolvedor Web',
  description: 'Desenvolvedor Web especialista em Front-end e Automações. Criando interfaces modernas e funcionais com HTML, CSS, Tailwind, JavaScript e PHP.',
  keywords: ['desenvolvedor web', 'front-end', 'automações', 'n8n', 'javascript', 'tailwind', 'php'],
  authors: [{ name: 'Leonardo Souza' }],
  openGraph: {
    title: 'Leonardo Souza | Desenvolvedor Web',
    description: 'Desenvolvedor Web especialista em Front-end e Automações',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f1419',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
