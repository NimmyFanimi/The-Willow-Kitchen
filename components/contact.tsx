"use client"

import { useState } from "react"
import { MapPin, Clock, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formState)
    // Reset form
    setFormState({ name: "", email: "", message: "" })
  }

  return (
    <section id="visit" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-sm tracking-widest uppercase mb-4 block">
            Find Us
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
            Come say hello
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto leading-relaxed">
            We&apos;re easy to find, just off the town centre. Pop in for a coffee 
            or stay for brunch — we&apos;d love to see you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-2">Address</h3>
                <address className="not-italic text-primary-foreground/80 leading-relaxed">
                  27 Eastcheap<br />
                  Letchworth Garden City<br />
                  Hertfordshire, SG6 3DA
                </address>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-2">Opening Hours</h3>
                <ul className="text-primary-foreground/80 space-y-1">
                  <li className="flex justify-between gap-8">
                    <span>Monday – Friday</span>
                    <span>8:00am – 4:00pm</span>
                  </li>
                  <li className="flex justify-between gap-8">
                    <span>Saturday</span>
                    <span>9:00am – 5:00pm</span>
                  </li>
                  <li className="flex justify-between gap-8">
                    <span>Sunday</span>
                    <span>9:00am – 3:00pm</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-2">Give us a ring</h3>
                <a 
                  href="tel:+441onal234567" 
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  01462 234 567
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-primary-foreground/5 rounded-lg p-8 border border-primary-foreground/10">
            <h3 className="font-serif text-xl mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit}>
              <FieldGroup>
                <Field>
                  <FieldLabel className="text-primary-foreground/90">Name</FieldLabel>
                  <Input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Your name"
                    required
                    className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:border-accent focus-visible:ring-accent/30"
                  />
                </Field>
                <Field>
                  <FieldLabel className="text-primary-foreground/90">Email</FieldLabel>
                  <Input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                    className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:border-accent focus-visible:ring-accent/30"
                  />
                </Field>
                <Field>
                  <FieldLabel className="text-primary-foreground/90">Message</FieldLabel>
                  <Textarea
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="How can we help?"
                    rows={4}
                    required
                    className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:border-accent focus-visible:ring-accent/30 resize-none"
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
  )
}
