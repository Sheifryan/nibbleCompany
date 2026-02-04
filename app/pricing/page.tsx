"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Check, X, ArrowRight, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const servicePricing = [
  {
    name: "Starter Project",
    description: "Perfect for small projects and MVPs",
    price: "$5,000",
    priceNote: "Starting from",
    features: [
      "Single feature application",
      "Up to 5 pages/screens",
      "Basic integrations",
      "2 revision rounds",
      "30 days support",
      "Source code delivery",
    ],
    notIncluded: [
      "Advanced integrations",
      "Custom design system",
      "Priority support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing businesses with complex needs",
    price: "$15,000",
    priceNote: "Starting from",
    features: [
      "Multi-feature application",
      "Up to 20 pages/screens",
      "Third-party integrations",
      "Custom design system",
      "5 revision rounds",
      "90 days support",
      "Source code delivery",
      "Documentation",
    ],
    notIncluded: [
      "24/7 dedicated support",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Full-scale solutions for large organizations",
    price: "Custom",
    priceNote: "Contact us",
    features: [
      "Unlimited features",
      "Unlimited pages/screens",
      "Enterprise integrations",
      "Custom design system",
      "Unlimited revisions",
      "24/7 dedicated support",
      "Source code delivery",
      "Full documentation",
      "Training sessions",
      "SLA guarantee",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    popular: false,
  },
]

const productPlans = [
  {
    name: "Basic",
    price: { monthly: 49, yearly: 39 },
    description: "Essential features for small teams",
    features: [
      "Up to 5 users",
      "Basic features",
      "Email support",
      "Standard integrations",
      "1GB storage",
    ],
    notIncluded: [
      "Advanced analytics",
      "Custom branding",
      "Priority support",
      "API access",
    ],
  },
  {
    name: "Professional",
    price: { monthly: 99, yearly: 79 },
    description: "Advanced features for growing businesses",
    features: [
      "Up to 25 users",
      "All Basic features",
      "Advanced analytics",
      "Priority support",
      "10GB storage",
      "Custom branding",
    ],
    notIncluded: [
      "Unlimited users",
      "Dedicated support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: { monthly: 249, yearly: 199 },
    description: "Complete solution for large organizations",
    features: [
      "Unlimited users",
      "All Professional features",
      "Dedicated support",
      "100GB storage",
      "API access",
      "Custom integrations",
      "SLA guarantee",
      "Training sessions",
    ],
    notIncluded: [],
  },
]

const faqs = [
  {
    question: "How do you determine project pricing?",
    answer: "Project pricing is based on complexity, features, timeline, and technology requirements. We provide detailed estimates after an initial consultation where we understand your specific needs.",
  },
  {
    question: "Do you offer payment plans for services?",
    answer: "Yes, we typically structure payments in milestones: 30% upfront, 40% at midpoint, and 30% upon completion. For larger projects, we can discuss custom payment arrangements.",
  },
  {
    question: "What's included in the SaaS product plans?",
    answer: "All SaaS plans include hosting, automatic updates, security patches, and basic support. Higher tiers unlock additional features, users, and premium support options.",
  },
  {
    question: "Can I switch between monthly and yearly billing?",
    answer: "Yes, you can switch between billing cycles at any time. When switching to yearly, you'll receive a prorated credit for any remaining monthly subscription.",
  },
  {
    question: "Do you offer custom pricing for specific needs?",
    answer: "Absolutely. Contact our sales team to discuss custom pricing for unique requirements, volume discounts, or special arrangements for startups and non-profits.",
  },
  {
    question: "What's your refund policy?",
    answer: "For services, we offer satisfaction guarantees with milestone-based payments. For SaaS products, we offer a 14-day free trial and 30-day money-back guarantee on all plans.",
  },
]

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly")

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            Pricing
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-header-foreground sm:text-5xl text-balance">
            Transparent Pricing for Every Need
          </h1>
          <p className="mt-6 text-lg text-header-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Whether you need custom development services or ready-to-use products, we have flexible pricing options to fit your budget.
          </p>
        </div>
      </section>

      {/* Services Pricing */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-heading">Development Services</h2>
            <p className="mt-2 text-muted-foreground">Custom software development pricing</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {servicePricing.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "relative rounded-xl p-8 border",
                  plan.popular 
                    ? "bg-header border-primary shadow-xl" 
                    : "bg-popover border-border"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={plan.popular ? "text-header-foreground" : ""}>
                  <h3 className={cn(
                    "text-xl font-semibold",
                    plan.popular ? "text-header-foreground" : "text-heading"
                  )}>
                    {plan.name}
                  </h3>
                  <p className={cn(
                    "mt-2 text-sm",
                    plan.popular ? "text-header-foreground/70" : "text-muted-foreground"
                  )}>
                    {plan.description}
                  </p>
                  
                  <div className="mt-6">
                    <p className={cn(
                      "text-sm",
                      plan.popular ? "text-header-foreground/70" : "text-muted-foreground"
                    )}>
                      {plan.priceNote}
                    </p>
                    <p className={cn(
                      "text-4xl font-bold",
                      plan.popular ? "text-primary" : "text-heading"
                    )}>
                      {plan.price}
                    </p>
                  </div>

                  <ul className="mt-8 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className={cn(
                          "h-5 w-5 shrink-0",
                          plan.popular ? "text-primary" : "text-primary"
                        )} />
                        <span className={cn(
                          "text-sm",
                          plan.popular ? "text-header-foreground/90" : "text-foreground"
                        )}>
                          {feature}
                        </span>
                      </li>
                    ))}
                    {plan.notIncluded.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <X className={cn(
                          "h-5 w-5 shrink-0",
                          plan.popular ? "text-header-foreground/40" : "text-muted-foreground/50"
                        )} />
                        <span className={cn(
                          "text-sm",
                          plan.popular ? "text-header-foreground/50" : "text-muted-foreground"
                        )}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button 
                      asChild 
                      className={cn(
                        "w-full",
                        plan.popular 
                          ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      )}
                    >
                      <Link href="/contact">{plan.cta}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            * Prices are indicative and may vary based on specific requirements. Contact us for a detailed quote.
          </p>
        </div>
      </section>

      {/* Products Pricing */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-heading">SaaS Product Plans</h2>
            <p className="mt-2 text-muted-foreground">Flexible pricing for our ready-to-use products</p>
            
            {/* Billing Toggle */}
            <div className="mt-8 inline-flex items-center rounded-lg bg-card p-1 border border-border">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  billingPeriod === "monthly" 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  billingPeriod === "yearly" 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Yearly
                <span className="ml-2 rounded-full bg-primary/20 px-2 py-0.5 text-xs text-primary">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {productPlans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "relative rounded-xl p-8 border",
                  plan.popular 
                    ? "bg-header border-primary shadow-xl" 
                    : "bg-popover border-border"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={plan.popular ? "text-header-foreground" : ""}>
                  <h3 className={cn(
                    "text-xl font-semibold",
                    plan.popular ? "text-header-foreground" : "text-heading"
                  )}>
                    {plan.name}
                  </h3>
                  <p className={cn(
                    "mt-2 text-sm",
                    plan.popular ? "text-header-foreground/70" : "text-muted-foreground"
                  )}>
                    {plan.description}
                  </p>
                  
                  <div className="mt-6">
                    <p className={cn(
                      "text-4xl font-bold",
                      plan.popular ? "text-primary" : "text-heading"
                    )}>
                      ${billingPeriod === "monthly" ? plan.price.monthly : plan.price.yearly}
                      <span className={cn(
                        "text-base font-normal",
                        plan.popular ? "text-header-foreground/70" : "text-muted-foreground"
                      )}>
                        /mo
                      </span>
                    </p>
                    {billingPeriod === "yearly" && (
                      <p className={cn(
                        "text-sm mt-1",
                        plan.popular ? "text-header-foreground/60" : "text-muted-foreground"
                      )}>
                        Billed annually (${plan.price.yearly * 12}/year)
                      </p>
                    )}
                  </div>

                  <ul className="mt-8 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 shrink-0 text-primary" />
                        <span className={cn(
                          "text-sm",
                          plan.popular ? "text-header-foreground/90" : "text-foreground"
                        )}>
                          {feature}
                        </span>
                      </li>
                    ))}
                    {plan.notIncluded.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <X className={cn(
                          "h-5 w-5 shrink-0",
                          plan.popular ? "text-header-foreground/40" : "text-muted-foreground/50"
                        )} />
                        <span className={cn(
                          "text-sm",
                          plan.popular ? "text-header-foreground/50" : "text-muted-foreground"
                        )}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button 
                      asChild 
                      className={cn(
                        "w-full",
                        plan.popular 
                          ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      )}
                    >
                      <Link href="/contact">Start Free Trial</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-heading">Frequently Asked Questions</h2>
            <p className="mt-2 text-muted-foreground">Everything you need to know about our pricing</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl bg-card p-6 border border-border">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-heading">{faq.question}</h3>
                    <p className="mt-2 text-muted-foreground">{faq.answer}</p>
                  </div>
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
            Need a Custom Quote?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Every business is unique. Contact us for a personalized quote tailored to your specific requirements.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link href="/contact">
                Get Custom Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
