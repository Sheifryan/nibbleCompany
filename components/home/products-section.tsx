"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Package, Building, CreditCard, ShoppingCart, ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    icon: Package,
    title: "Inventory Management System",
    description: "Complete inventory tracking, stock management, and warehouse operations platform.",
    features: ["Real-time tracking", "Multi-warehouse", "Automated alerts", "Reporting"],
    type: "SaaS",
    href: "/products/inventory-management",
  },
  {
    icon: CreditCard,
    title: "POS System",
    description: "Modern point-of-sale solution for retail and hospitality businesses.",
    features: ["Quick checkout", "Inventory sync", "Multi-payment", "Analytics"],
    type: "SaaS",
    href: "/products/pos-system",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Platform",
    description: "Scalable online store solution with advanced features and integrations.",
    features: ["Custom storefront", "Payment gateways", "Order management", "SEO ready"],
    type: "Custom",
    href: "/products/ecommerce",
  },
  {
    icon: Building,
    title: "School Management System",
    description: "Comprehensive education management platform for schools and institutions.",
    features: ["Student records", "Attendance", "Grade management", "Parent portal"],
    type: "Hybrid",
    href: "/products/school-management",
  },
]

export function ProductsSection() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            Our Products
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl text-balance">
            Ready-to-Deploy Solutions for Every Industry
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Choose from our suite of proven products or customize them to fit your specific business needs.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={product.href}
                className="group block h-full rounded-xl bg-card p-8 border border-border transition-all hover:shadow-lg hover:border-primary/50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <product.icon className="h-7 w-7" />
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    product.type === "SaaS" 
                      ? "bg-primary/10 text-primary" 
                      : product.type === "Custom" 
                        ? "bg-heading/10 text-heading" 
                        : "bg-muted text-muted-foreground"
                  }`}>
                    {product.type}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-heading group-hover:text-primary transition-colors">
                  {product.title}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {product.description}
                </p>

                {/* Features */}
                <div className="mt-6 grid grid-cols-2 gap-2">
                  {product.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center text-sm font-medium text-primary">
                  Learn more
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/products">
              Explore All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
