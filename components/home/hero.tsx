"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Play, Code, Cloud, Shield, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  { icon: Code, text: "Custom Software" },
  { icon: Cloud, text: "Cloud Solutions" },
  { icon: Shield, text: "Secure & Scalable" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-6">
              <Sparkles className="h-4 w-4" />
              Trusted by 500+ Companies Worldwide
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl lg:text-6xl text-balance">
              Build Scalable Software{" "}
              <span className="text-primary">Solutions</span> for Your Business
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              From custom software development to enterprise SaaS platforms, we deliver technology solutions that drive growth and transform businesses. Partner with experts who understand your vision.
            </p>

            {/* Features Pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              {features.map((feature) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-2 rounded-lg bg-card px-4 py-2 text-sm font-medium text-card-foreground"
                >
                  <feature.icon className="h-4 w-4 text-primary" />
                  {feature.text}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">
                  Get a Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary bg-transparent">
                <Link href="/services">
                  <Play className="mr-2 h-4 w-4" />
                  Explore Services
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex items-center gap-8 border-t border-border pt-8">
              <div>
                <p className="text-3xl font-bold text-heading">500+</p>
                <p className="text-sm text-muted-foreground">Projects Delivered</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="text-3xl font-bold text-heading">98%</p>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </div>
              <div className="h-12 w-px bg-border hidden sm:block" />
              <div className="hidden sm:block">
                <p className="text-3xl font-bold text-heading">10+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative lg:ml-4"
          >
            <div className="relative">
              {/* Main Card */}
              <div className="relative rounded-2xl bg-header p-8 shadow-2xl">
                <div className="absolute -top-4 -right-4 h-24 w-24 rounded-xl bg-primary/20 blur-2xl" />
                <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-xl bg-primary/10 blur-2xl" />
                
                <div className="relative space-y-6">
                  {/* Code Preview */}
                  <div className="rounded-lg bg-[#1e293b] p-4">
                    <div className="flex gap-2 mb-3">
                      <div className="h-3 w-3 rounded-full bg-red-500" />
                      <div className="h-3 w-3 rounded-full bg-yellow-500" />
                      <div className="h-3 w-3 rounded-full bg-green-500" />
                    </div>
                    <pre className="text-sm text-green-400 font-mono">
                      <code>{`const nibbleTech = {
  services: ["SaaS", "Cloud", "Mobile"],
  expertise: "Enterprise Solutions",
  delivery: "Agile & Scalable"
};`}</code>
                    </pre>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-header-foreground/10 p-4">
                      <p className="text-2xl font-bold text-primary">99.9%</p>
                      <p className="text-sm text-header-foreground/80">Uptime SLA</p>
                    </div>
                    <div className="rounded-lg bg-header-foreground/10 p-4">
                      <p className="text-2xl font-bold text-primary">24/7</p>
                      <p className="text-sm text-header-foreground/80">Support</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -left-4 top-1/4 rounded-lg bg-popover p-4 shadow-xl border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">SOC 2 Compliant</p>
                    <p className="text-xs text-muted-foreground">Enterprise Security</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -right-4 bottom-1/4 rounded-lg bg-popover p-4 shadow-xl border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Cloud className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">AWS Partner</p>
                    <p className="text-xs text-muted-foreground">Cloud Certified</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
