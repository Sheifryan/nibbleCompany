import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Code, Cloud, Smartphone, Database, Server, Shield, Zap, Building, ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Services | Nibble Tech - Custom Software & IT Solutions",
  description: "Explore our comprehensive range of software development services including custom software, SaaS development, mobile apps, cloud hosting, and IT consulting.",
}

const services = [
  {
    category: "Core Services",
    items: [
      {
        icon: Code,
        title: "Custom Software Development",
        description: "Tailor-made solutions designed to meet your unique business requirements and drive operational efficiency.",
        features: ["Requirements Analysis", "Agile Development", "Quality Assurance", "Deployment & Support"],
        href: "/services/custom-software",
      },
      {
        icon: Cloud,
        title: "SaaS Development",
        description: "Build scalable, cloud-native SaaS platforms with modern architecture and seamless user experiences.",
        features: ["Multi-tenant Architecture", "Subscription Management", "API-first Design", "Auto-scaling"],
        href: "/services/saas-development",
      },
      {
        icon: Code,
        title: "Web Application Development",
        description: "Modern web applications built with cutting-edge technologies for optimal performance and user experience.",
        features: ["Responsive Design", "Progressive Web Apps", "SEO Optimization", "Performance Tuning"],
        href: "/services/web-development",
      },
      {
        icon: Smartphone,
        title: "Mobile App Development",
        description: "Native and cross-platform mobile applications that engage users and extend your digital presence.",
        features: ["iOS & Android", "React Native", "Flutter", "App Store Optimization"],
        href: "/services/mobile-development",
      },
      {
        icon: Database,
        title: "API Development & Integration",
        description: "Robust API solutions that connect systems, enable integrations, and power your digital ecosystem.",
        features: ["RESTful APIs", "GraphQL", "Third-party Integration", "API Documentation"],
        href: "/services/api-development",
      },
    ],
  },
  {
    category: "Infrastructure & DevOps",
    items: [
      {
        icon: Cloud,
        title: "Cloud Hosting & Deployment",
        description: "Enterprise-grade cloud infrastructure on AWS, Azure, and Google Cloud with 99.9% uptime guarantee.",
        features: ["AWS / Azure / GCP", "Auto-scaling", "Load Balancing", "Disaster Recovery"],
        href: "/services/cloud-hosting",
      },
      {
        icon: Server,
        title: "DevOps & CI/CD",
        description: "Streamline your development workflow with automated pipelines and infrastructure as code.",
        features: ["Pipeline Automation", "Container Orchestration", "Infrastructure as Code", "Monitoring"],
        href: "/services/devops",
      },
      {
        icon: Server,
        title: "Server Setup & Maintenance",
        description: "Professional server configuration, optimization, and ongoing maintenance services.",
        features: ["Server Configuration", "Performance Tuning", "Security Hardening", "24/7 Monitoring"],
        href: "/services/server-setup",
      },
      {
        icon: Zap,
        title: "Performance Optimization",
        description: "Boost your application speed and efficiency with comprehensive performance audits and optimization.",
        features: ["Load Testing", "Code Optimization", "Database Tuning", "CDN Setup"],
        href: "/services/performance",
      },
    ],
  },
  {
    category: "Security & Consulting",
    items: [
      {
        icon: Shield,
        title: "Cybersecurity Services",
        description: "Comprehensive security solutions to protect your data, systems, and digital assets from threats.",
        features: ["Security Audits", "Penetration Testing", "Compliance", "Incident Response"],
        href: "/services/cybersecurity",
      },
      {
        icon: Shield,
        title: "System Audits",
        description: "In-depth analysis of your existing systems to identify improvements and optimization opportunities.",
        features: ["Code Review", "Architecture Assessment", "Performance Analysis", "Security Scanning"],
        href: "/services/system-audits",
      },
      {
        icon: Building,
        title: "IT Consulting",
        description: "Strategic technology guidance to help you make informed decisions and achieve business goals.",
        features: ["Technology Strategy", "Digital Transformation", "Vendor Selection", "Project Planning"],
        href: "/services/it-consulting",
      },
      {
        icon: Database,
        title: "System Integration",
        description: "Seamlessly connect disparate systems and applications to create unified business workflows.",
        features: ["ERP Integration", "CRM Integration", "Data Migration", "API Gateway"],
        href: "/services/system-integration",
      },
    ],
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Our Services
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-header-foreground sm:text-5xl text-balance">
              Comprehensive Technology Solutions
            </h1>
            <p className="mt-6 text-lg text-header-foreground/80 leading-relaxed">
              From custom software development to enterprise infrastructure, we provide end-to-end technology services that help businesses innovate, scale, and succeed.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">
                  Get a Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((section, sectionIndex) => (
        <section 
          key={section.category} 
          className={sectionIndex % 2 === 0 ? "bg-background py-20" : "bg-muted py-20"}
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="text-2xl font-bold text-heading mb-12">{section.category}</h2>
            <div className="grid gap-8 lg:grid-cols-2">
              {section.items.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group block rounded-xl bg-popover p-8 border border-border transition-all hover:shadow-lg hover:border-primary/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <service.icon className="h-7 w-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-heading group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 flex items-center text-sm font-medium text-primary">
                        Learn more
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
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
            Ready to Start Your Project?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Contact us today for a free consultation and let&apos;s discuss how we can help bring your vision to life.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link href="/contact">
                Request a Quote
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
