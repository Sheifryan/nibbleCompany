import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Briefcase, MapPin, Clock, Heart, Zap, Users, GraduationCap, Coffee, ArrowRight, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Careers | Nibble Tech - Join Our Team",
  description: "Join Nibble Tech and build the future of business technology. Explore open positions in software development, design, and more.",
}

const benefits = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health insurance, mental health support, and wellness programs.",
  },
  {
    icon: Zap,
    title: "Flexible Work",
    description: "Remote-first culture with flexible hours. Work from anywhere that inspires you.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Growth",
    description: "Annual learning budget, conference attendance, and professional development opportunities.",
  },
  {
    icon: Users,
    title: "Great Team",
    description: "Work with talented, passionate people who love what they do and support each other.",
  },
  {
    icon: Coffee,
    title: "Work-Life Balance",
    description: "Generous PTO, paid parental leave, and respect for your time outside work.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "Build products used by businesses worldwide. Your work makes a real difference.",
  },
]

const openPositions = [
  {
    title: "Senior Full-Stack Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Build scalable web applications using React, Node.js, and cloud technologies.",
  },
  {
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Design and maintain CI/CD pipelines, infrastructure, and cloud deployments.",
  },
  {
    title: "UI/UX Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description: "Create beautiful, intuitive interfaces for web and mobile applications.",
  },
  {
    title: "Project Manager",
    department: "Operations",
    location: "Remote",
    type: "Full-time",
    description: "Lead client projects from inception to delivery, ensuring quality and timeliness.",
  },
  {
    title: "Mobile Developer (React Native)",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Develop cross-platform mobile applications with a focus on performance and UX.",
  },
  {
    title: "Technical Writer",
    department: "Documentation",
    location: "Remote",
    type: "Part-time",
    description: "Create clear, comprehensive documentation for our products and APIs.",
  },
]

const values = [
  "We ship fast and iterate",
  "We communicate openly",
  "We own our work",
  "We help each other grow",
  "We celebrate wins together",
]

export default function CareersPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Careers
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-header-foreground sm:text-5xl text-balance">
              Build the Future With Us
            </h1>
            <p className="mt-6 text-lg text-header-foreground/80 leading-relaxed">
              Join a team of passionate technologists building innovative solutions for businesses worldwide. We&apos;re always looking for talented people who share our vision.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <a href="#positions">
                  View Open Positions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-2xl font-bold text-heading mb-6">Our Culture</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Nibble Tech, we believe great work happens when talented people are given the freedom to do their best. We&apos;ve built a culture that values autonomy, collaboration, and continuous learning.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you&apos;re a seasoned expert or early in your career, you&apos;ll find opportunities to grow, lead, and make an impact. We celebrate diverse perspectives and believe the best ideas can come from anywhere.
              </p>
              <div className="space-y-3">
                {values.map((value) => (
                  <div key={value} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-card p-6 border border-border">
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-muted-foreground">Team members</p>
              </div>
              <div className="rounded-xl bg-card p-6 border border-border">
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-muted-foreground">Countries</p>
              </div>
              <div className="rounded-xl bg-card p-6 border border-border">
                <p className="text-3xl font-bold text-primary">4.8</p>
                <p className="text-muted-foreground">Glassdoor rating</p>
              </div>
              <div className="rounded-xl bg-card p-6 border border-border">
                <p className="text-3xl font-bold text-primary">95%</p>
                <p className="text-muted-foreground">Retention rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-heading">Benefits & Perks</h2>
            <p className="mt-2 text-muted-foreground">We take care of our team so they can do their best work</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="rounded-xl bg-popover p-6 border border-border">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-heading">{benefit.title}</h3>
                <p className="mt-2 text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="bg-background py-20 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-heading">Open Positions</h2>
            <p className="mt-2 text-muted-foreground">Find your next role at Nibble Tech</p>
          </div>
          <div className="space-y-4">
            {openPositions.map((position) => (
              <div
                key={position.title}
                className="group rounded-xl bg-card p-6 border border-border transition-all hover:shadow-lg hover:border-primary/50"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-heading group-hover:text-primary transition-colors">
                      {position.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">{position.description}</p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Briefcase className="h-4 w-4" />
                        {position.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {position.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {position.type}
                      </span>
                    </div>
                  </div>
                  <div className="sm:ml-4">
                    <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                      <Link href={`/contact?position=${encodeURIComponent(position.title)}`}>
                        Apply Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* General Application */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-header-foreground">Don&apos;t See Your Role?</h2>
          <p className="mt-4 text-header-foreground/80 max-w-2xl mx-auto">
            We&apos;re always interested in meeting talented people. Send us your resume and tell us how you&apos;d like to contribute to Nibble Tech.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact?type=general-application">
                Submit General Application
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-heading">Our Hiring Process</h2>
            <p className="mt-2 text-muted-foreground">What to expect when you apply</p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { step: 1, title: "Application Review", description: "We review your application and get back within 5 business days." },
              { step: 2, title: "Initial Call", description: "30-minute chat to learn about you and share more about the role." },
              { step: 3, title: "Technical Interview", description: "Deep dive into your skills and experience relevant to the position." },
              { step: 4, title: "Team Meet", description: "Meet potential teammates and get a feel for our culture." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-heading">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
