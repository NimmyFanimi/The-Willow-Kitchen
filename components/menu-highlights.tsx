const menuItems = [
  {
    name: "Full Brunch",
    description: "Eggs your way, sourdough toast, proper bacon, roasted tomatoes, and whatever else we felt like adding that week.",
    image: "/images/full-brunch.jpg",
  },
  {
    name: "Eggs Benedict",
    description: "Two poached eggs, house-cured ham, hollandaise made fresh each morning. Available until 2pm.",
    image: "/images/eggs-benedict.jpg",
  },
  {
    name: "Avocado Toast",
    description: "Smashed avo, chilli flakes, lemon, on thick-cut sourdough. Add a poached egg if you want — most people do.",
    image: "/images/avocado-toast.jpg",
  },
  {
    name: "Seasonal Specials",
    description: "We change these every week or two depending on what's in season. Worth asking what's on when you come in.",
    image: "/images/seasonal-specials.jpg",
  },
  {
    name: "Coffee & Drinks",
    description: "Flat whites, oat lattes, filter, or a proper pot of tea if that's more your thing.",
    image: "/images/coffee-drinks.jpg",
  },
  {
    name: "Homemade Cakes & Pastries",
    description: "Baked in-house, changes daily. If the brown butter banana bread is on the board, get it.",
    image: "/images/cakes-pastries.jpg",
  },
]

export function MenuHighlights() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-primary mb-4">
            What we do best
          </h2>
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-border" />
            <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
            <div className="h-px w-8 bg-border" />
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {menuItems.map((item) => (
            <article
              key={item.name}
              className="bg-white/80 rounded-sm p-5 md:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow duration-300"
            >
              {/* Image */}
              <div className="aspect-square w-full mb-4 bg-secondary/60 rounded-sm overflow-hidden">
                <img 
                  src={item.image || `/placeholder.svg?height=300&width=300`}
                  alt={item.image ? item.name : ""}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-lg md:text-xl text-foreground mb-2">
                {item.name}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
