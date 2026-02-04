import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Target, Eye, Heart, Users, Award, Globe, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Us | Nibble Tech - Your Technology Partner",
  description: "Learn about Nibble Tech's mission, values, and the team behind our innovative software solutions. Discover why businesses trust us as their technology partner.",
}

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We pursue excellence in every line of code, every design decision, and every client interaction. Quality is non-negotiable.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe the best solutions come from working closely with our clients and treating them as true partners in success.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Transparency and honesty guide everything we do. We communicate openly and deliver on our promises.",
  },
  {
    icon: Globe,
    title: "Innovation",
    description: "We stay at the forefront of technology, continuously learning and adopting new approaches to solve complex problems.",
  },
]

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "500+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Team Members" },
]

const team = [
  {
    name: "Alex Chen",
    role: "CEO & Founder",
    description: "15+ years in enterprise software, former tech lead at Fortune 500 companies.",
  },
  {
    name: "Sarah Johnson",
    role: "CTO",
    description: "Expert in cloud architecture and scalable systems, AWS certified solutions architect.",
  },
  {
    name: "Michael Rodriguez",
    role: "Head of Engineering",
    description: "Full-stack expert with a passion for clean code and developer experience.",
  },
  {
    name: "Emily Watson",
    role: "Head of Design",
    description: "UX specialist focused on creating intuitive, accessible digital experiences.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              About Us
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-header-foreground sm:text-5xl text-balance">
              Building the Future of Business Technology
            </h1>
            <p className="mt-6 text-lg text-header-foreground/80 leading-relaxed">
              Nibble Tech is a team of passionate technologists dedicated to helping businesses thrive in the digital age. We combine technical expertise with business acumen to deliver solutions that drive real results.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-xl bg-popover p-8 border border-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-6">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-heading">Our Mission</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To empower businesses of all sizes with innovative, scalable technology solutions that drive growth, improve efficiency, and create lasting competitive advantages. We believe every organization deserves access to world-class software development expertise.
              </p>
            </div>
            <div className="rounded-xl bg-popover p-8 border border-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-6">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-heading">Our Vision</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To be the most trusted technology partner for businesses worldwide, known for delivering exceptional software solutions that transform industries and improve lives. We envision a future where technology seamlessly enables human potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-heading mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-left">
              <p>
                Nibble Tech was founded in 2014 with a simple belief: businesses deserve technology partners who truly understand their challenges and can deliver solutions that make a real difference.
              </p>
              <p>
                What started as a small team of passionate developers has grown into a full-service technology company serving clients across industries and continents. Along the way, we&apos;ve stayed true to our founding principles: technical excellence, client partnership, and relentless innovation.
              </p>
              <p>
                Today, we&apos;re proud to have helped over 500 businesses transform their operations with custom software, SaaS platforms, and enterprise solutions. From startups launching their first product to enterprises modernizing legacy systems, we bring the same dedication and expertise to every project.
              </p>
              <p>
                As we look to the future, we remain committed to pushing boundaries, embracing new technologies, and helping our clients stay ahead in an ever-evolving digital landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-header-foreground">Our Core Values</h2>
            <p className="mt-2 text-header-foreground/70">The principles that guide everything we do</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-xl bg-header-foreground/5 p-6 border border-header-foreground/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground mb-4">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-header-foreground">{value.title}</h3>
                <p className="mt-2 text-sm text-header-foreground/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-heading">Leadership Team</h2>
            <p className="mt-2 text-muted-foreground">Meet the people driving our mission forward</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="rounded-xl bg-card p-6 border border-border text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary text-2xl font-bold mb-4">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="text-lg font-semibold text-heading">{member.name}</h3>
                <p className="text-sm text-primary font-medium">{member.role}</p>
                <p className="mt-3 text-sm text-muted-foreground">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-heading">Recognition</h2>
            <p className="mt-2 text-muted-foreground">Awards and certifications we&apos;re proud of</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "AWS Partner", description: "Advanced consulting partner" },
              { title: "ISO 27001", description: "Information security certified" },
              { title: "Clutch Top B2B", description: "Top software development company" },
            ].map((award) => (
              <div key={award.title} className="flex items-center gap-4 rounded-xl bg-popover p-6 border border-border">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-heading">{award.title}</h3>
                  <p className="text-sm text-muted-foreground">{award.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl text-balance">
            Ready to Work Together?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Let&apos;s discuss how Nibble Tech can help you achieve your technology goals.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10">
              <Link href="/careers">Join Our Team</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
