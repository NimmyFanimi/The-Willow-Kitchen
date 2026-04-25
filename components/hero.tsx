import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative h-[100vh] w-full overflow-hidden">
      {/* Deep warm brown/olive base color */}
      <div className="absolute inset-0 bg-[#3d3a2f]" />
      
      {/* Background Image - covers entire hero area */}
      <img 
        src="/images/hero-cafe.jpg"
        alt="Sunlit café table with coffee, flowers, and morning light streaming through the window"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      
      {/* Warm dark overlay for text legibility */}
      <div className="absolute inset-0 bg-[#2f2d24]/60" />
      
      {/* Subtle grain texture */}
      <div 
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content - vertically centered */}
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="text-center max-w-2xl">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] text-white leading-[1.1] mb-6 tracking-[0.01em]">
            Good food, no rush.
          </h1>
          <p className="text-base sm:text-lg text-white/80 mb-10 max-w-md mx-auto leading-relaxed">
            A quiet corner in Letchworth Garden City for brunch done properly, 
            good coffee, and unhurried mornings.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white px-10 py-6 text-sm tracking-[0.15em] uppercase font-medium shadow-lg hover:shadow-xl transition-all"
          >
            <Link href="/menu">See the Menu</Link>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <span className="text-white/40 text-xs tracking-[0.2em] uppercase">Scroll</span>
        <svg 
          className="w-4 h-4 text-white/40 animate-bounce" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={1.5} 
            d="M19 14l-7 7m0 0l-7-7" 
          />
        </svg>
      </div>
    </section>
  )
}
