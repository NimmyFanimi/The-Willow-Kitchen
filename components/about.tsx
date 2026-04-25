import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <span className="text-accent text-sm tracking-widest uppercase mb-4 block">
              About Us
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
              A neighbourhood spot, <br className="hidden md:block" />
              not a chain.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The Willow Kitchen started with a simple idea: make the kind of place 
                we&apos;d want to spend our Sunday mornings. Somewhere with good coffee, 
                proper food, and none of the rush.
              </p>
              <p>
                We&apos;re tucked away in the heart of Letchworth Garden City, in a 
                building that&apos;s seen a few different lives. We kept the original 
                features where we could — the worn floorboards, the big windows that 
                let in all that morning light.
              </p>
              <p>
                Our kitchen team arrives early to bake, prep, and get things ready. 
                We source from local farms and suppliers, because it tastes better 
                and it&apos;s the right thing to do. Nothing fancy, just food made 
                with care.
              </p>
            </div>
            
            {/* Signature-style element */}
            <div className="mt-8 pt-8 border-t border-border">
              <p className="font-serif text-lg text-foreground italic">
                &ldquo;Come for the coffee, stay for the atmosphere.&rdquo;
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                — Emma & Tom, Founders
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/about-interior.jpg"
                alt="Cosy café interior with teal walls, warm pendant lights, ornate gold mirror, and glass pastry display"
                fill
                className="object-cover"
              />
              {/* Warm overlay for consistency */}
              <div className="absolute inset-0 bg-accent/5" />
            </div>
            {/* Small secondary image */}
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-lg overflow-hidden shadow-lg -mt-16 md:-mt-24 ml-auto mr-8 border-4 border-background">
              <Image
                src="/images/about-croissant.jpg"
                alt="Chocolate drizzled croissant on a blue plate with latte"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
