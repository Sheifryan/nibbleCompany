"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    content: "Nibble Tech transformed our operations with a custom inventory system that reduced our processing time by 60%. Their team understood our needs perfectly and delivered beyond expectations.",
    author: "Sarah Chen",
    role: "Operations Director",
    company: "TechFlow Logistics",
    rating: 5,
  },
  {
    content: "The SaaS platform they built for us has scaled seamlessly from 100 to 10,000 users. Their architecture decisions were spot-on, and their ongoing support has been exceptional.",
    author: "Michael Rodriguez",
    role: "CTO",
    company: "EduStart Inc",
    rating: 5,
  },
  {
    content: "Working with Nibble Tech was a game-changer for our startup. They helped us launch our MVP in just 8 weeks, and the product quality attracted our first round of funding.",
    author: "Emily Watson",
    role: "Founder & CEO",
    company: "HealthSync",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="bg-muted py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            Client Success Stories
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl text-balance">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            See what our clients say about partnering with Nibble Tech for their technology needs.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="h-full rounded-xl bg-popover p-8 shadow-sm border border-border">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="h-8 w-8 text-primary/30" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground leading-relaxed">
                  &quot;{testimonial.content}&quot;
                </p>

                {/* Author */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    {testimonial.author.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
