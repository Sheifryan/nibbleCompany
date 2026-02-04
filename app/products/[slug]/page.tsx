import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowRight, CheckCircle, Package, Building, CreditCard, ShoppingCart, GraduationCap, Truck, Calendar, Lock, BarChart, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"

const productsData: Record<string, {
  title: string
  description: string
  icon: typeof Package
  type: "SaaS" | "Custom" | "Hybrid"
  pricing: string
  heroDescription: string
  features: { title: string; description: string }[]
  benefits: string[]
  useCases: string[]
  screenshots?: string[]
}> = {
  "inventory-management": {
    title: "Inventory Management System",
    description: "Complete inventory tracking and warehouse management platform.",
    icon: Package,
    type: "SaaS",
    pricing: "Starting from $99/mo",
    heroDescription: "Take control of your inventory with our comprehensive management system. Track stock levels, manage multiple warehouses, and automate reordering - all from one powerful platform.",
    features: [
      { title: "Real-time Stock Tracking", description: "Monitor inventory levels across all locations in real-time with instant updates and alerts." },
      { title: "Multi-warehouse Support", description: "Manage inventory across multiple warehouses, stores, or locations from a single dashboard." },
      { title: "Automated Reordering", description: "Set reorder points and let the system automatically generate purchase orders when stock runs low." },
      { title: "Barcode & QR Scanning", description: "Streamline operations with barcode and QR code support for quick item identification and tracking." },
      { title: "Reporting & Analytics", description: "Gain insights with comprehensive reports on stock movement, turnover, and forecasting." },
      { title: "Integration Ready", description: "Seamlessly connect with popular e-commerce platforms, accounting software, and shipping carriers." },
    ],
    benefits: [
      "Reduce stockouts by up to 80%",
      "Lower carrying costs by 25%",
      "Save 10+ hours per week on manual tracking",
      "Improve order accuracy to 99.9%",
      "Real-time visibility across all channels",
      "Scalable from small business to enterprise",
    ],
    useCases: [
      "Retail stores and chains",
      "E-commerce businesses",
      "Manufacturing companies",
      "Distribution centers",
      "Wholesale operations",
      "Multi-location businesses",
    ],
  },
  "rental-management": {
    title: "Rental Management System",
    description: "Comprehensive rental business management platform.",
    icon: Building,
    type: "SaaS",
    pricing: "Starting from $149/mo",
    heroDescription: "Streamline your rental business with our all-in-one platform. From booking management to maintenance tracking, handle everything in one place.",
    features: [
      { title: "Online Booking Portal", description: "Allow customers to browse availability and book rentals directly through your branded portal." },
      { title: "Maintenance Scheduling", description: "Track asset maintenance schedules, service history, and automate maintenance reminders." },
      { title: "Customer Management", description: "Comprehensive CRM with customer history, preferences, and communication tracking." },
      { title: "Payment Processing", description: "Accept payments, deposits, and security holds with integrated payment processing." },
      { title: "Asset Tracking", description: "Monitor asset location, condition, and utilization with detailed tracking and reporting." },
      { title: "Contract Management", description: "Generate, send, and manage rental contracts with e-signature support." },
    ],
    benefits: [
      "Increase booking efficiency by 60%",
      "Reduce double-bookings to zero",
      "Automate 80% of administrative tasks",
      "Improve customer satisfaction scores",
      "Better asset utilization tracking",
      "Streamlined maintenance management",
    ],
    useCases: [
      "Equipment rental companies",
      "Property management",
      "Vehicle rental businesses",
      "Event equipment rentals",
      "Tool and machinery rentals",
      "Party and event rentals",
    ],
  },
  "pos-system": {
    title: "POS System",
    description: "Modern point-of-sale solution for retail and hospitality.",
    icon: CreditCard,
    type: "SaaS",
    pricing: "Starting from $79/mo",
    heroDescription: "Transform your checkout experience with our modern POS system. Fast, reliable, and packed with features to help you sell more and serve customers better.",
    features: [
      { title: "Quick Checkout", description: "Intuitive interface designed for speed with customizable quick buttons and shortcuts." },
      { title: "Inventory Sync", description: "Real-time inventory synchronization across all sales channels and locations." },
      { title: "Multi-payment Options", description: "Accept cash, cards, mobile payments, and split payments with ease." },
      { title: "Employee Management", description: "Track employee hours, permissions, sales performance, and commissions." },
      { title: "Sales Analytics", description: "Detailed sales reports, trends analysis, and performance dashboards." },
      { title: "Offline Mode", description: "Continue selling even without internet connection with automatic sync when back online." },
    ],
    benefits: [
      "Process transactions 50% faster",
      "Reduce checkout errors by 95%",
      "Real-time inventory visibility",
      "Detailed sales insights",
      "Works offline for reliability",
      "Easy staff training",
    ],
    useCases: [
      "Retail stores",
      "Restaurants and cafes",
      "Boutiques and specialty shops",
      "Quick service restaurants",
      "Pop-up shops and markets",
      "Service businesses",
    ],
  },
  "ecommerce": {
    title: "E-commerce Platform",
    description: "Scalable online store solution with advanced features.",
    icon: ShoppingCart,
    type: "Custom",
    pricing: "Request Quote",
    heroDescription: "Launch and grow your online business with our customizable e-commerce platform. Built for performance, designed for conversions.",
    features: [
      { title: "Custom Storefront", description: "Fully customizable storefront design that reflects your brand identity." },
      { title: "Payment Gateways", description: "Support for multiple payment providers including Stripe, PayPal, and local options." },
      { title: "Order Management", description: "Comprehensive order processing, fulfillment tracking, and returns management." },
      { title: "SEO Optimization", description: "Built-in SEO tools for better search engine rankings and visibility." },
      { title: "Marketing Tools", description: "Email marketing, discount codes, loyalty programs, and abandoned cart recovery." },
      { title: "Multi-channel Selling", description: "Sell on your website, social media, and marketplaces from one platform." },
    ],
    benefits: [
      "Increase conversion rates by 35%",
      "Reduce cart abandonment",
      "Better search engine rankings",
      "Unified multi-channel management",
      "Scalable architecture",
      "Full customization control",
    ],
    useCases: [
      "Online retailers",
      "D2C brands",
      "B2B e-commerce",
      "Subscription businesses",
      "Digital product sellers",
      "Marketplace operators",
    ],
  },
  "school-management": {
    title: "School Management System",
    description: "Comprehensive education management platform.",
    icon: GraduationCap,
    type: "Hybrid",
    pricing: "Starting from $299/mo",
    heroDescription: "Modernize your educational institution with our comprehensive management system. From admissions to graduation, manage the entire student lifecycle.",
    features: [
      { title: "Student Records", description: "Complete student information management including academic history and documentation." },
      { title: "Attendance Tracking", description: "Digital attendance with notifications to parents and detailed reporting." },
      { title: "Grade Management", description: "Gradebook, report cards, transcripts, and academic performance tracking." },
      { title: "Parent Portal", description: "Keep parents informed with access to grades, attendance, and school communications." },
      { title: "Fee Management", description: "Handle tuition, fees, invoicing, and payment tracking with online payment options." },
      { title: "Timetable & Scheduling", description: "Create and manage class schedules, exam timetables, and resource allocation." },
    ],
    benefits: [
      "Reduce administrative work by 60%",
      "Improve parent engagement",
      "Paperless record management",
      "Real-time academic tracking",
      "Streamlined fee collection",
      "Better resource utilization",
    ],
    useCases: [
      "K-12 schools",
      "Colleges and universities",
      "Training institutes",
      "Coaching centers",
      "Language schools",
      "Vocational training",
    ],
  },
  "hospital-management": {
    title: "Hospital Management System",
    description: "End-to-end healthcare management solution.",
    icon: Building,
    type: "Custom",
    pricing: "Request Quote",
    heroDescription: "Deliver better patient care with our comprehensive hospital management system. Streamline operations, improve efficiency, and enhance patient outcomes.",
    features: [
      { title: "Patient Records (EMR)", description: "Electronic medical records with complete patient history and documentation." },
      { title: "Appointment Scheduling", description: "Online booking, appointment management, and automated reminders." },
      { title: "Billing & Insurance", description: "Comprehensive billing with insurance claim processing and payment tracking." },
      { title: "Pharmacy Management", description: "Inventory management, prescription tracking, and drug interaction alerts." },
      { title: "Lab Integration", description: "Connect with laboratory systems for test ordering and result management." },
      { title: "Department Management", description: "Manage departments, staff schedules, and resource allocation." },
    ],
    benefits: [
      "Improve patient care quality",
      "Reduce wait times by 40%",
      "Streamline billing processes",
      "Better inventory management",
      "Comprehensive reporting",
      "HIPAA compliant",
    ],
    useCases: [
      "Hospitals",
      "Clinics",
      "Medical centers",
      "Diagnostic centers",
      "Specialty practices",
      "Healthcare networks",
    ],
  },
  "booking-system": {
    title: "Booking & Reservation System",
    description: "Flexible booking platform for service businesses.",
    icon: Calendar,
    type: "SaaS",
    pricing: "Starting from $59/mo",
    heroDescription: "Let customers book your services anytime, anywhere. Our flexible reservation system adapts to your business needs.",
    features: [
      { title: "Online Booking", description: "24/7 online booking with real-time availability and instant confirmation." },
      { title: "Calendar Management", description: "Visual calendar with drag-and-drop scheduling and conflict prevention." },
      { title: "Automated Reminders", description: "Reduce no-shows with automated email and SMS reminders." },
      { title: "Payment Integration", description: "Accept deposits, full payments, and cancellation fees online." },
      { title: "Multi-location Support", description: "Manage bookings across multiple locations from one dashboard." },
      { title: "Customer Portal", description: "Self-service portal for customers to manage their bookings." },
    ],
    benefits: [
      "Available 24/7 for bookings",
      "Reduce no-shows by 50%",
      "Save hours on phone bookings",
      "Improve customer experience",
      "Increase booking volume",
      "Multi-location management",
    ],
    useCases: [
      "Hotels and accommodations",
      "Restaurants",
      "Salons and spas",
      "Fitness studios",
      "Healthcare appointments",
      "Event venues",
    ],
  },
  "logistics": {
    title: "Delivery & Logistics Platform",
    description: "Complete logistics management with route optimization.",
    icon: Truck,
    type: "Hybrid",
    pricing: "Starting from $199/mo",
    heroDescription: "Optimize your delivery operations with intelligent routing, real-time tracking, and comprehensive logistics management.",
    features: [
      { title: "Route Optimization", description: "AI-powered route planning to minimize delivery time and fuel costs." },
      { title: "Real-time Tracking", description: "Live tracking of deliveries with accurate ETAs and status updates." },
      { title: "Driver Mobile App", description: "Easy-to-use app for drivers with navigation, delivery confirmation, and proof of delivery." },
      { title: "Customer Notifications", description: "Keep customers informed with automated delivery updates and tracking links." },
      { title: "Fleet Management", description: "Manage your fleet with maintenance scheduling and performance monitoring." },
      { title: "Analytics Dashboard", description: "Comprehensive analytics on delivery performance, costs, and efficiency." },
    ],
    benefits: [
      "Reduce delivery costs by 30%",
      "Improve on-time delivery rates",
      "Real-time visibility",
      "Better customer satisfaction",
      "Optimized fleet utilization",
      "Data-driven decisions",
    ],
    useCases: [
      "Last-mile delivery",
      "Courier services",
      "Food delivery",
      "E-commerce fulfillment",
      "Field service operations",
      "Distribution companies",
    ],
  },
  "authentication": {
    title: "Authentication Service",
    description: "Secure, scalable authentication solution.",
    icon: Lock,
    type: "SaaS",
    pricing: "Starting from $49/mo",
    heroDescription: "Implement enterprise-grade authentication in minutes. Secure your applications with SSO, MFA, and comprehensive identity management.",
    features: [
      { title: "Single Sign-On (SSO)", description: "Enable SSO with SAML, OIDC, and popular identity providers." },
      { title: "Multi-factor Authentication", description: "Add extra security with TOTP, SMS, email, and biometric authentication." },
      { title: "Social Logins", description: "Allow users to sign in with Google, Facebook, Apple, and more." },
      { title: "User Management", description: "Complete user lifecycle management with roles and permissions." },
      { title: "Audit Logs", description: "Comprehensive logging of all authentication events for compliance." },
      { title: "Developer APIs", description: "Easy-to-integrate APIs and SDKs for all major platforms." },
    ],
    benefits: [
      "Implement auth in minutes",
      "Enterprise-grade security",
      "Reduce sign-up friction",
      "Compliance ready",
      "Scalable to millions",
      "Developer friendly",
    ],
    useCases: [
      "SaaS applications",
      "Mobile apps",
      "Enterprise applications",
      "API security",
      "Customer identity",
      "Workforce identity",
    ],
  },
  "payment-gateway": {
    title: "Payment Gateway Integration",
    description: "Unified payment processing solution.",
    icon: CreditCard,
    type: "SaaS",
    pricing: "Starting from $39/mo",
    heroDescription: "Accept payments globally with our unified payment gateway. Support multiple providers, currencies, and payment methods from one integration.",
    features: [
      { title: "Multi-provider Support", description: "Connect with Stripe, PayPal, Square, and regional payment providers." },
      { title: "Subscription Billing", description: "Handle recurring payments, trials, upgrades, and cancellations." },
      { title: "Invoice Generation", description: "Create and send professional invoices with automatic payment links." },
      { title: "Fraud Detection", description: "Built-in fraud prevention with machine learning and rule-based filters." },
      { title: "Multi-currency", description: "Accept payments in 100+ currencies with automatic conversion." },
      { title: "Detailed Reporting", description: "Financial reports, reconciliation, and transaction analytics." },
    ],
    benefits: [
      "One integration, multiple providers",
      "Reduce payment failures",
      "Global payment acceptance",
      "Lower processing costs",
      "Automated reconciliation",
      "PCI compliant",
    ],
    useCases: [
      "E-commerce stores",
      "SaaS businesses",
      "Marketplaces",
      "Subscription services",
      "B2B payments",
      "International businesses",
    ],
  },
  "analytics": {
    title: "Analytics Dashboard",
    description: "Customizable analytics and reporting platform.",
    icon: BarChart,
    type: "SaaS",
    pricing: "Starting from $79/mo",
    heroDescription: "Turn your data into actionable insights with our powerful analytics platform. Build custom dashboards and reports in minutes.",
    features: [
      { title: "Real-time Analytics", description: "Live data streaming with instant updates and real-time visualizations." },
      { title: "Custom Dashboards", description: "Drag-and-drop dashboard builder with 50+ visualization types." },
      { title: "Data Connectors", description: "Connect to databases, APIs, spreadsheets, and third-party tools." },
      { title: "Scheduled Reports", description: "Automate report generation and delivery via email." },
      { title: "Data Export", description: "Export data in multiple formats including CSV, Excel, and PDF." },
      { title: "Team Collaboration", description: "Share dashboards, set permissions, and collaborate in real-time." },
    ],
    benefits: [
      "Data-driven decisions",
      "Real-time visibility",
      "No coding required",
      "Connect any data source",
      "Automated reporting",
      "Team collaboration",
    ],
    useCases: [
      "Business intelligence",
      "Marketing analytics",
      "Sales performance",
      "Operations monitoring",
      "Financial reporting",
      "Executive dashboards",
    ],
  },
  "notifications": {
    title: "Notification Service",
    description: "Multi-channel notification platform.",
    icon: Bell,
    type: "SaaS",
    pricing: "Starting from $29/mo",
    heroDescription: "Reach your users across every channel with our unified notification platform. Send targeted messages via email, SMS, push, and in-app.",
    features: [
      { title: "Multi-channel Delivery", description: "Send notifications via email, SMS, push notifications, and in-app messages." },
      { title: "Template Management", description: "Create and manage notification templates with dynamic content." },
      { title: "Scheduling", description: "Schedule notifications for optimal delivery times and time zones." },
      { title: "User Preferences", description: "Let users control their notification preferences and channels." },
      { title: "Analytics", description: "Track delivery rates, open rates, and engagement metrics." },
      { title: "API & Webhooks", description: "Easy integration with comprehensive APIs and webhook support." },
    ],
    benefits: [
      "Unified notification management",
      "Higher engagement rates",
      "Reduced development time",
      "Better deliverability",
      "User preference management",
      "Detailed analytics",
    ],
    useCases: [
      "Transactional notifications",
      "Marketing campaigns",
      "Alert systems",
      "User engagement",
      "Workflow notifications",
      "Two-factor authentication",
    ],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = productsData[slug]
  
  if (!product) {
    return {
      title: "Product Not Found | Nibble Tech",
    }
  }
  
  return {
    title: `${product.title} | Nibble Tech`,
    description: product.description,
  }
}

export function generateStaticParams() {
  return Object.keys(productsData).map((slug) => ({ slug }))
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = productsData[slug]
  
  if (!product) {
    notFound()
  }
  
  const ProductIcon = product.icon

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl">
            <Link 
              href="/products" 
              className="inline-flex items-center text-sm text-primary hover:text-primary/80 mb-6"
            >
              <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
              Back to Products
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <ProductIcon className="h-8 w-8" />
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                product.type === "SaaS" 
                  ? "bg-primary/20 text-primary" 
                  : product.type === "Custom" 
                    ? "bg-header-foreground/20 text-header-foreground" 
                    : "bg-header-foreground/10 text-header-foreground/80"
              }`}>
                {product.type}
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-header-foreground sm:text-5xl text-balance">
              {product.title}
            </h1>
            <p className="mt-6 text-lg text-header-foreground/80 leading-relaxed">
              {product.heroDescription}
            </p>
            <p className="mt-4 text-2xl font-bold text-primary">{product.pricing}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">
                  Request Demo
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

      {/* Features Section */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-2xl font-bold text-heading mb-12">Key Features</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div key={feature.title} className="rounded-xl bg-card p-6 border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-heading">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-heading mb-8">Benefits</h2>
              <div className="space-y-4">
                {product.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-heading mb-8">Use Cases</h2>
              <div className="grid grid-cols-2 gap-4">
                {product.useCases.map((useCase) => (
                  <div key={useCase} className="rounded-lg bg-popover p-4 border border-border">
                    <span className="text-foreground">{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl text-balance">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Request a demo today and see how {product.title} can transform your operations.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link href="/contact">
                Request Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10">
              <Link href="/contact">Contact Sales</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
