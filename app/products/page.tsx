import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Package, Building, CreditCard, ShoppingCart, GraduationCap, Truck, Calendar, Lock, BarChart, Bell, ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Products | Nibble Tech - Ready-to-Deploy Software Solutions",
  description: "Explore our suite of proven software products including inventory management, POS systems, e-commerce platforms, and industry-specific solutions.",
}

const products = [
  {
    category: "SaaS Platforms",
    description: "Subscription-based platforms ready to deploy with minimal customization.",
    items: [
      {
        icon: Package,
        title: "Inventory Management System",
        description: "Complete inventory tracking, stock management, and warehouse operations platform for businesses of all sizes.",
        features: ["Real-time tracking", "Multi-warehouse support", "Automated alerts", "Barcode scanning", "Reporting & analytics"],
        type: "SaaS",
        pricing: "Starting from $99/mo",
        href: "/products/inventory-management",
      },
      {
        icon: Building,
        title: "Rental Management System",
        description: "Comprehensive rental business management with booking, maintenance tracking, and customer management.",
        features: ["Online booking", "Maintenance scheduling", "Customer portal", "Payment processing", "Asset tracking"],
        type: "SaaS",
        pricing: "Starting from $149/mo",
        href: "/products/rental-management",
      },
      {
        icon: CreditCard,
        title: "POS System",
        description: "Modern point-of-sale solution for retail and hospitality with seamless payment processing.",
        features: ["Quick checkout", "Inventory sync", "Multi-payment options", "Employee management", "Sales analytics"],
        type: "SaaS",
        pricing: "Starting from $79/mo",
        href: "/products/pos-system",
      },
      {
        icon: ShoppingCart,
        title: "E-commerce Platform",
        description: "Scalable online store solution with advanced features and third-party integrations.",
        features: ["Custom storefront", "Payment gateways", "Order management", "SEO optimization", "Marketing tools"],
        type: "Custom",
        pricing: "Request Quote",
        href: "/products/ecommerce",
      },
    ],
  },
  {
    category: "Industry Solutions",
    description: "Specialized solutions designed for specific industries with custom or hybrid deployment options.",
    items: [
      {
        icon: GraduationCap,
        title: "School Management System",
        description: "Comprehensive education management platform for schools, colleges, and training institutions.",
        features: ["Student records", "Attendance tracking", "Grade management", "Parent portal", "Fee management"],
        type: "Hybrid",
        pricing: "Starting from $299/mo",
        href: "/products/school-management",
      },
      {
        icon: Building,
        title: "Hospital Management System",
        description: "End-to-end healthcare management solution for hospitals, clinics, and medical centers.",
        features: ["Patient records", "Appointment scheduling", "Billing & insurance", "Pharmacy management", "Lab integration"],
        type: "Custom",
        pricing: "Request Quote",
        href: "/products/hospital-management",
      },
      {
        icon: Calendar,
        title: "Booking & Reservation System",
        description: "Flexible booking platform for hotels, restaurants, salons, and service businesses.",
        features: ["Online booking", "Calendar management", "Automated reminders", "Payment integration", "Multi-location"],
        type: "SaaS",
        pricing: "Starting from $59/mo",
        href: "/products/booking-system",
      },
      {
        icon: Truck,
        title: "Delivery & Logistics Platform",
        description: "Complete logistics management with route optimization and real-time tracking.",
        features: ["Route optimization", "Real-time tracking", "Driver app", "Customer notifications", "Analytics dashboard"],
        type: "Hybrid",
        pricing: "Starting from $199/mo",
        href: "/products/logistics",
      },
    ],
  },
  {
    category: "Tools & APIs",
    description: "Developer-focused tools and APIs to enhance your existing applications.",
    items: [
      {
        icon: Lock,
        title: "Authentication Service",
        description: "Secure, scalable authentication solution with SSO, MFA, and social login support.",
        features: ["SSO integration", "Multi-factor auth", "Social logins", "User management", "Audit logs"],
        type: "SaaS",
        pricing: "Starting from $49/mo",
        href: "/products/authentication",
      },
      {
        icon: CreditCard,
        title: "Payment Gateway Integration",
        description: "Unified payment processing solution supporting multiple payment providers.",
        features: ["Multi-provider support", "Subscription billing", "Invoice generation", "Fraud detection", "Reporting"],
        type: "SaaS",
        pricing: "Starting from $39/mo",
        href: "/products/payment-gateway",
      },
      {
        icon: BarChart,
        title: "Analytics Dashboard",
        description: "Customizable analytics platform with real-time data visualization and reporting.",
        features: ["Real-time analytics", "Custom dashboards", "Data export", "Scheduled reports", "API access"],
        type: "SaaS",
        pricing: "Starting from $79/mo",
        href: "/products/analytics",
      },
      {
        icon: Bell,
        title: "Notification Service",
        description: "Multi-channel notification platform for email, SMS, push, and in-app messaging.",
        features: ["Multi-channel", "Templates", "Scheduling", "Analytics", "API integration"],
        type: "SaaS",
        pricing: "Starting from $29/mo",
        href: "/products/notifications",
      },
    ],
  },
]

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Our Products
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-header-foreground sm:text-5xl text-balance">
              Ready-to-Deploy Software Solutions
            </h1>
            <p className="mt-6 text-lg text-header-foreground/80 leading-relaxed">
              Choose from our suite of proven products or customize them to fit your specific business needs. All products come with dedicated support and regular updates.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">
                  Request a Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-header-foreground/30 text-header-foreground bg-transparent hover:bg-header-foreground/10">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Sections */}
      {products.map((section, sectionIndex) => (
        <section 
          key={section.category} 
          className={sectionIndex % 2 === 0 ? "bg-background py-20" : "bg-muted py-20"}
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-heading">{section.category}</h2>
              <p className="mt-2 text-muted-foreground">{section.description}</p>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              {section.items.map((product) => (
                <Link
                  key={product.title}
                  href={product.href}
                  className="group block rounded-xl bg-popover p-8 border border-border transition-all hover:shadow-lg hover:border-primary/50"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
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

                  <h3 className="text-xl font-semibold text-heading group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {product.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <CheckCircle className="h-3.5 w-3.5 text-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-lg font-semibold text-heading">{product.pricing}</span>
                    <div className="flex items-center text-sm font-medium text-primary">
                      Learn more
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl text-balance">
            Need a Custom Solution?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Can&apos;t find exactly what you need? We can customize any of our products or build something entirely new for your specific requirements.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link href="/contact">
                Request Custom Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
