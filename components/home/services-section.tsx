"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Code, Cloud, Smartphone, Database, Server, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Tailor-made solutions designed to meet your unique business requirements and drive operational efficiency.",
    href: "/services/custom-software",
  },
  {
    icon: Cloud,
    title: "SaaS Development",
    description: "Build scalable, cloud-native SaaS platforms with modern architecture and seamless user experiences.",
    href: "/services/saas-development",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that engage users and extend your digital presence.",
    href: "/services/mobile-development",
  },
  {
    icon: Database,
    title: "API Development",
    description: "Robust API solutions that connect systems, enable integrations, and power your digital ecosystem.",
    href: "/services/api-development",
  },
  {
    icon: Server,
    title: "Cloud & DevOps",
    description: "Infrastructure automation, CI/CD pipelines, and cloud deployment for reliable, scalable operations.",
    href: "/services/cloud-hosting",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your data, systems, and digital assets from threats.",
    href: "/services/cybersecurity",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function ServicesSection() {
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
            Our Services
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl text-balance">
            Comprehensive Technology Solutions for Modern Businesses
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            From concept to deployment, we provide end-to-end technology services that help businesses innovate, scale, and succeed in the digital age.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Link
                href={service.href}
                className="group block h-full rounded-xl bg-popover p-8 shadow-sm border border-border transition-all hover:shadow-lg hover:border-primary/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-heading group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center text-sm font-medium text-primary">
                  Learn more
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
