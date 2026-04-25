"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/visit", label: "Visit Us" },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-[#FAF6F0] border-b border-border/20 transition-shadow duration-300",
        isScrolled && "shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
      )}
    >
      <nav className="max-w-6xl mx-auto px-6 sm:px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link 
          href="/" 
          className={cn(
            "font-serif text-xl md:text-2xl tracking-[0.03em] transition-colors",
            pathname === "/" ? "text-primary" : "text-primary hover:text-primary/80"
          )}
        >
          The Willow Kitchen
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "text-sm tracking-[0.1em] uppercase transition-colors",
                  isActive(link.href) 
                    ? "text-primary font-semibold" 
                    : "text-foreground/50 hover:text-primary font-normal"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 transition-colors text-foreground/70 hover:text-primary"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FAF6F0] border-t border-border/20">
          <ul className="flex flex-col py-3">
            <li>
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "block px-6 py-3 transition-colors text-sm tracking-[0.1em] uppercase",
                  pathname === "/"
                    ? "text-primary font-semibold"
                    : "text-foreground/50 hover:text-primary"
                )}
              >
                Home
              </Link>
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "block px-6 py-3 transition-colors text-sm tracking-[0.1em] uppercase",
                    isActive(link.href)
                      ? "text-primary font-semibold"
                      : "text-foreground/50 hover:text-primary"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
