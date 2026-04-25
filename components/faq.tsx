"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Do you take reservations?",
    answer:
      "We keep things relaxed and don't take bookings for regular tables. Just pop in and we'll find you a spot. For groups of 6 or more, give us a ring and we'll do our best to accommodate you.",
  },
  {
    question: "Is the menu suitable for dietary requirements?",
    answer:
      "Absolutely. We have plenty of vegetarian options, and many dishes can be made vegan or gluten-free — just ask. Our team knows the menu inside out and can guide you through what works for you.",
  },
  {
    question: "Do you have outdoor seating?",
    answer:
      "Yes! We have a small courtyard garden out back with a handful of tables. It's a lovely sun trap on warmer days. Dogs are welcome outside too.",
  },
  {
    question: "Can I buy your coffee beans to take home?",
    answer:
      "You can indeed. We sell bags of our house blend roasted by a small roastery in Hitchin. Ask at the counter and we'll sort you out.",
  },
]

export function FAQ() {
  return (
    <section className="py-24 md:py-32 relative">
      {/* Subtle texture */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-3xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-accent text-sm tracking-widest uppercase mb-4 block">
            Questions
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
            Frequently asked
          </h2>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border/60 rounded-lg px-6 data-[state=open]:shadow-md transition-shadow"
            >
              <AccordionTrigger className="text-left font-serif text-lg hover:no-underline hover:text-primary py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
