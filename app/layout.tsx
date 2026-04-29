import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'

export const metadata: Metadata = {
  title: 'Jàng — Plateforme de formation Sonatel',
  description: 'Consultez le catalogue des sessions, inscrivez-vous aux formations et découvrez les formateurs disponibles.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <Navbar />
        <Hero />
        {children}
      </body>
    </html>
  )
}
