import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Menu | The Willow Kitchen",
  description: "Our full menu of brunch dishes, coffee, and homemade cakes. Simple, honest food made fresh each day.",
}

const menuSections = [
  {
    title: "Full Brunch",
    description: "Served all day, every day.",
    items: [
      { name: "The Full Willow", description: "Free-range eggs your way, smoked bacon, Cumberland sausage, roasted tomatoes, mushrooms, beans, and sourdough toast." },
      { name: "The Veggie Willow", description: "Free-range eggs, halloumi, roasted tomatoes, mushrooms, avocado, beans, and sourdough toast." },
      { name: "Shakshuka", description: "Baked eggs in spiced tomato sauce with peppers, onions, and fresh herbs. Served with warm flatbread." },
      { name: "Smoked Salmon Plate", description: "Scottish smoked salmon, scrambled eggs, capers, pickled onions, and toasted bagel." },
      { name: "Pancake Stack", description: "Fluffy American-style pancakes with maple syrup, fresh berries, and whipped cream." },
    ],
  },
  {
    title: "Eggs Benedict",
    description: "Poached eggs and hollandaise on a toasted English muffin.",
    items: [
      { name: "Classic Benedict", description: "With honey-roasted ham." },
      { name: "Eggs Royale", description: "With Scottish smoked salmon." },
      { name: "Eggs Florentine", description: "With wilted spinach and roasted tomatoes." },
      { name: "Mushroom Benedict", description: "With garlic mushrooms and truffle oil." },
    ],
  },
  {
    title: "Avocado Toast",
    description: "On thick-cut sourdough from the local bakery.",
    items: [
      { name: "Simple Avo", description: "Smashed avocado, lemon, chilli flakes, and sea salt." },
      { name: "Avo & Eggs", description: "With two poached eggs and everything bagel seasoning." },
      { name: "Loaded Avo", description: "With feta, cherry tomatoes, pomegranate seeds, and za'atar." },
      { name: "Salmon Avo", description: "With smoked salmon, cream cheese, and fresh dill." },
    ],
  },
  {
    title: "Seasonal Specials",
    description: "Changes with what's fresh and in season.",
    items: [
      { name: "Spring Greens Bowl", description: "Asparagus, peas, broad beans, poached egg, and lemon herb dressing." },
      { name: "Seasonal Soup", description: "Made fresh each day. Ask your server for today's flavour." },
      { name: "Weekend Rarebit", description: "Rich cheese sauce on thick toast, with a side salad. Saturday & Sunday only." },
    ],
  },
  {
    title: "Coffee & Drinks",
    description: "Beans roasted locally by Letchworth Coffee Co.",
    items: [
      { name: "Espresso / Doppio", description: "Single or double shot of our house blend." },
      { name: "Flat White", description: "Double espresso with velvety steamed milk." },
      { name: "Latte / Cappuccino", description: "Classic coffee with your choice of milk." },
      { name: "Filter Coffee", description: "Slow-brewed single origin, black or with milk." },
      { name: "Hot Chocolate", description: "Rich Belgian chocolate with steamed milk and marshmallows." },
      { name: "Fresh Juices", description: "Orange, apple, or seasonal fruit blend. Pressed in-house." },
      { name: "Loose Leaf Tea", description: "English Breakfast, Earl Grey, Green, or herbal infusions." },
    ],
  },
  {
    title: "Homemade Cakes & Pastries",
    description: "Baked fresh each morning by our pastry chef.",
    items: [
      { name: "Croissant", description: "Buttery, flaky, classic French pastry." },
      { name: "Pain au Chocolat", description: "Croissant dough with dark chocolate batons." },
      { name: "Almond Croissant", description: "Filled with frangipane and topped with flaked almonds." },
      { name: "Carrot Cake", description: "Moist spiced cake with cream cheese frosting and walnuts." },
      { name: "Victoria Sponge", description: "Classic vanilla sponge with jam and cream." },
      { name: "Seasonal Tart", description: "Changes with the seasons. Ask your server." },
      { name: "Brownie", description: "Rich, fudgy chocolate brownie. Gluten-free option available." },
    ],
  },
]

export default function MenuPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Page Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-accent text-sm tracking-widest uppercase mb-4 block">
            What We Serve
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Our Menu
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-lg">
            Simple, honest food made fresh each day. Local ingredients where we can, 
            and no shortcuts.
          </p>
        </div>
      </section>

      {/* Menu Sections */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-4xl mx-auto px-6">
          {menuSections.map((section, index) => (
            <div 
              key={section.title}
              className={`${index !== 0 ? "pt-16 md:pt-20" : ""} ${index !== menuSections.length - 1 ? "pb-16 md:pb-20 border-b border-border/50" : ""}`}
            >
              <div className="mb-8 md:mb-10">
                <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-2">
                  {section.title}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {section.description}
                </p>
              </div>
              
              <ul className="space-y-6">
                {section.items.map((item) => (
                  <li key={item.name} className="group">
                    <h3 className="font-serif text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
