"use client"

import React from "react"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, ArrowRight, Zap } from "lucide-react"

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-header to-header/95 py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm text-header-foreground/80">Let's Start a Conversation</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-header-foreground mb-6 text-balance leading-tight">
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl text-header-foreground/80 max-w-3xl mx-auto text-pretty font-light">
              Have a project in mind? We would love to hear from you. Let's discuss how we can help transform your vision into reality.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-24">
              {[
                {
                  icon: Mail,
                  title: "Email Us",
                  info: "hello@nibbletech.com",
                  subInfo: "support@nibbletech.com",
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  info: "+1 (555) 123-4567",
                  subInfo: "Mon-Fri, 9am-6pm EST",
                },
                {
                  icon: MapPin,
                  title: "Visit Us",
                  info: "123 Tech Boulevard",
                  subInfo: "San Francisco, CA 94105",
                },
                {
                  icon: Clock,
                  title: "Business Hours",
                  info: "Monday - Friday",
                  subInfo: "9:00 AM - 6:00 PM EST",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl border border-border shadow-sm hover:shadow-lg hover:border-accent/50 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-heading mb-3 text-lg">{item.title}</h3>
                  <p className="text-foreground font-medium">{item.info}</p>
                  <p className="text-muted-foreground text-sm mt-1">{item.subInfo}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20 lg:py-28 bg-background border-t border-border">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Form */}
              <div className="bg-white p-8 lg:p-12 rounded-2xl border border-border shadow-sm hover:shadow-xl transition-shadow duration-300">
                {isSubmitted ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-accent" />
                    </div>
                    <h3 className="text-3xl font-bold text-heading mb-3">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-foreground/70 mb-8 max-w-md mx-auto">
                      Thank you for reaching out. Our team will review your message and get back to you within 24 hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} className="rounded-full">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="text-3xl lg:text-4xl font-bold text-heading mb-3">
                        Send Us a Message
                      </h2>
                      <p className="text-foreground/70 text-lg">
                        Fill out the form below and we will be in touch shortly.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="firstName" className="text-sm font-medium text-heading">First Name</Label>
                          <Input
                            id="firstName"
                            placeholder="John"
                            required
                            className="bg-muted/50 border-border rounded-lg h-11 focus:bg-muted"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName" className="text-sm font-medium text-heading">Last Name</Label>
                          <Input
                            id="lastName"
                            placeholder="Doe"
                            required
                            className="bg-muted/50 border-border rounded-lg h-11 focus:bg-muted"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium text-heading">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@company.com"
                          required
                          className="bg-muted/50 border-border rounded-lg h-11 focus:bg-muted"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-medium text-heading">Company</Label>
                        <Input
                          id="company"
                          placeholder="Your Company"
                          className="bg-muted/50 border-border rounded-lg h-11 focus:bg-muted"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service" className="text-sm font-medium text-heading">What can we help you with?</Label>
                        <Select>
                          <SelectTrigger className="bg-muted/50 border-border rounded-lg h-11 focus:bg-muted">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="custom-software">
                              Custom Software Development
                            </SelectItem>
                            <SelectItem value="saas">SaaS Solutions</SelectItem>
                            <SelectItem value="cloud">Cloud & Hosting</SelectItem>
                            <SelectItem value="consulting">IT Consulting</SelectItem>
                            <SelectItem value="support">Technical Support</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="budget" className="text-sm font-medium text-heading">Budget Range</Label>
                        <Select>
                          <SelectTrigger className="bg-muted/50 border-border rounded-lg h-11 focus:bg-muted">
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                            <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                            <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                            <SelectItem value="100k+">$100,000+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-sm font-medium text-heading">Message</Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us about your project, timeline, and expectations..."
                          rows={6}
                          required
                          className="bg-muted/50 border-border rounded-lg resize-none focus:bg-muted"
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full rounded-lg h-12 text-base font-semibold"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message
                            <Send className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </div>

              {/* Info Section */}
              <div className="space-y-10">
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-heading mb-5">
                    Let&apos;s Build Something Great Together
                  </h2>
                  <p className="text-foreground/70 text-lg leading-relaxed">
                    Whether you&apos;re looking to develop a new product, scale your existing infrastructure, or need expert guidance on your technology strategy, we&apos;re here to help.
                  </p>
                </div>

                <div className="space-y-5">
                  <h3 className="text-2xl font-bold text-heading">
                    What Happens Next?
                  </h3>
                  {[
                    {
                      step: "1",
                      title: "We Review Your Message",
                      description:
                        "Our team reviews your inquiry and assigns the right expert to your project.",
                    },
                    {
                      step: "2",
                      title: "Discovery Call",
                      description:
                        "We schedule a call to understand your requirements, goals, and timeline.",
                    },
                    {
                      step: "3",
                      title: "Proposal & Roadmap",
                      description:
                        "You receive a detailed proposal with scope, timeline, and investment.",
                    },
                    {
                      step: "4",
                      title: "Kickoff & Execution",
                      description:
                        "Once approved, we begin work with a dedicated project team.",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4 p-4 rounded-lg border border-border/50 hover:border-accent/30 hover:bg-muted/30 transition-all duration-300">
                      <div className="w-10 h-10 bg-accent/20 text-accent rounded-full flex items-center justify-center font-bold shrink-0 text-sm">
                        {item.step}
                      </div>
                      <div className="pt-1">
                        <h4 className="font-semibold text-heading text-base">{item.title}</h4>
                        <p className="text-foreground/60 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20 p-8 rounded-xl">
                  <h3 className="font-bold text-heading mb-2 text-lg">
                    Prefer to Talk Directly?
                  </h3>
                  <p className="text-foreground/70 text-sm mb-6">
                    Schedule a free 30-minute consultation call with one of our solution architects.
                  </p>
                  <Button variant="outline" className="w-full rounded-lg h-11 border-accent/30 hover:bg-accent/10 bg-transparent">
                    Schedule a Call
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-background border-t border-border">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <h2 className="text-3xl lg:text-4xl font-bold text-heading mb-4">Visit Our Office</h2>
              <p className="text-foreground/70 text-lg">
                Located in the heart of San Francisco's tech hub
              </p>
            </div>
            <div className="aspect-[16/6] bg-gradient-to-br from-muted to-muted/60 rounded-2xl border border-border flex items-center justify-center overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-accent mx-auto mb-4" />
                <p className="text-heading font-semibold text-lg mb-1">
                  123 Tech Boulevard
                </p>
                <p className="text-foreground/70">
                  San Francisco, CA 94105
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
