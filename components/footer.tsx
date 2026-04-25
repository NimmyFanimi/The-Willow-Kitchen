import Link from "next/link"
import { Instagram } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Tagline */}
          <div className="text-center md:text-left">
            <Link 
              href="/" 
              className="font-serif text-2xl tracking-tight hover:text-accent transition-colors"
            >
              The Willow Kitchen
            </Link>
            <p className="text-background/60 text-sm mt-2">
              Good food, no rush.
            </p>
          </div>

          {/* Navigation */}
          <nav>
            <ul className="flex items-center gap-6 text-sm">
              <li>
                <Link 
                  href="/menu" 
                  className="text-background/70 hover:text-accent transition-colors"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link 
                  href="/visit" 
                  className="text-background/70 hover:text-accent transition-colors"
                >
                  Visit Us
                </Link>
              </li>
            </ul>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/10 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
          <p>© {currentYear} The Willow Kitchen. All rights reserved.</p>
          <p>
            Made with care in Letchworth Garden City.
          </p>
        </div>
      </div>
    </footer>
  )
}
