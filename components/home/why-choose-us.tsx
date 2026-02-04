"use client"

import { motion } from "framer-motion"
import { Zap, Users, Shield, Clock, Award, HeartHandshake } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Rapid Development",
    description: "Agile methodologies ensure fast delivery without compromising quality. Get your product to market faster.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Work with experienced developers, architects, and consultants who understand enterprise requirements.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliant practices and industry-standard security protocols protect your data and systems.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock technical support ensures your systems run smoothly at all times.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "500+ successful projects across diverse industries with 98% client satisfaction rate.",
  },
  {
    icon: HeartHandshake,
    title: "Partnership Approach",
    description: "We become an extension of your team, invested in your long-term success and growth.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-header py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            Why Nibble Tech
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-header-foreground sm:text-4xl text-balance">
            Your Technology Partner for Growth
          </h2>
          <p className="mt-4 text-lg text-header-foreground/80 leading-relaxed">
            We combine technical expertise with business acumen to deliver solutions that drive real results.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="rounded-xl bg-header-foreground/5 p-8 border border-header-foreground/10 transition-all hover:bg-header-foreground/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-header-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-header-foreground/70 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
