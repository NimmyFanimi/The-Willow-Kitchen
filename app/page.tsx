import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { MenuHighlights } from "@/components/menu-highlights"
import { About } from "@/components/about"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <MenuHighlights />
      <About />
      <FAQ />
      <Footer />
    </main>
  )
}
