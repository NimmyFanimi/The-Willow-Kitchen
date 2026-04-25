"use client"

import { useState } from "react"
import { MapPin, Clock, Phone, Instagram } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"

export default function VisitPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formState)
    setFormState({ name: "", email: "", message: "" })
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Page Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-accent text-sm tracking-widest uppercase mb-4 block">
            Find Us
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Visit Us
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-lg">
            We&apos;re easy to find, just off the town centre. Pop in for a coffee 
            or stay for brunch — we&apos;d love to see you.
          </p>
        </div>
      </section>

      {/* Info & Contact */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Contact Info */}
            <div className="space-y-10">
              {/* Opening Hours */}
              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-3">Opening Hours</h2>
                  <ul className="text-muted-foreground space-y-2 text-sm">
                    <li className="flex justify-between gap-8 max-w-xs">
                      <span>Tuesday – Friday</span>
                      <span>8:00am – 3:00pm</span>
                    </li>
                    <li className="flex justify-between gap-8 max-w-xs">
                      <span>Saturday – Sunday</span>
                      <span>8:30am – 4:00pm</span>
                    </li>
                    <li className="flex justify-between gap-8 max-w-xs text-accent font-medium">
                      <span>Monday</span>
                      <span>Closed</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-3">Address</h2>
                  <address className="not-italic text-muted-foreground leading-relaxed text-sm">
                    27 Eastcheap<br />
                    Letchworth Garden City<br />
                    Hertfordshire, SG6 3DA
                  </address>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-3">Give us a ring</h2>
                  <a 
                    href="tel:+441462234567" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    01462 234 567
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card border border-border/60 rounded-lg p-8">
              <h2 className="font-serif text-xl text-foreground mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit}>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Name</FieldLabel>
                    <Input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Email</FieldLabel>
                    <Input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="your@email.com"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Message</FieldLabel>
                    <Textarea
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="How can we help?"
                      rows={4}
                      required
                      className="resize-none"
                    />
                  </Field>
                </FieldGroup>
                <Button
                  type="submit"
                  className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Instagram className="w-6 h-6 text-primary" />
            <span className="text-sm tracking-widest uppercase text-muted-foreground">
              @thewillowkitchen
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
            Follow along on Instagram
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-10 text-sm">
            Behind the scenes, daily specials, and the occasional latte art.
          </p>
          
          {/* Instagram Feed */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
            {[
              { id: 1, src: "/images/insta-1.jpg", alt: "Iced coffee on marble table" },
              { id: 2, src: "/images/insta-2.jpg", alt: "Chocolate cake slice with coffee" },
              { id: 3, src: "/images/insta-3.jpg", alt: "Coffee, open book, and botanicals on wooden table" },
              { id: 4, src: "/images/insta-4.jpg", alt: "Modern café lounge with gallery wall and seating" },
            ].map((item) => (
              <div 
                key={item.id}
                className="aspect-square bg-border/30 rounded-lg flex items-center justify-center overflow-hidden"
              >
                <img 
                  src={item.src} 
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <a
            href="https://instagram.com/thewillowkitchen"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-10 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
          >
            <Instagram className="w-4 h-4" />
            Follow us on Instagram
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
