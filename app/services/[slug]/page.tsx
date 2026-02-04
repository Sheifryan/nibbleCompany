import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowRight, CheckCircle, Code, Cloud, Smartphone, Database, Server, Shield, Zap, Building } from "lucide-react"
import { Button } from "@/components/ui/button"

const servicesData: Record<string, {
  title: string
  description: string
  icon: typeof Code
  heroDescription: string
  features: string[]
  process: { step: number; title: string; description: string }[]
  useCases: string[]
  technologies: string[]
}> = {
  "custom-software": {
    title: "Custom Software Development",
    description: "Tailor-made solutions designed to meet your unique business requirements.",
    icon: Code,
    heroDescription: "We build custom software solutions that perfectly align with your business processes, giving you a competitive edge with technology tailored to your exact needs.",
    features: [
      "Comprehensive requirements analysis and planning",
      "Agile development methodology with iterative delivery",
      "Full-stack development with modern technologies",
      "Rigorous quality assurance and testing",
      "Seamless deployment and integration",
      "Ongoing maintenance and support",
      "Documentation and knowledge transfer",
      "Scalable architecture design",
    ],
    process: [
      { step: 1, title: "Discovery", description: "We analyze your business needs, challenges, and goals to define the project scope." },
      { step: 2, title: "Planning", description: "Creating detailed specifications, architecture design, and development roadmap." },
      { step: 3, title: "Development", description: "Iterative development with regular demos and feedback incorporation." },
      { step: 4, title: "Testing", description: "Comprehensive testing including unit, integration, and user acceptance testing." },
      { step: 5, title: "Deployment", description: "Smooth deployment with minimal downtime and thorough documentation." },
      { step: 6, title: "Support", description: "Ongoing maintenance, updates, and technical support." },
    ],
    useCases: [
      "Enterprise Resource Planning (ERP) Systems",
      "Customer Relationship Management (CRM)",
      "Workflow Automation Tools",
      "Data Analytics Platforms",
      "Internal Business Applications",
      "Legacy System Modernization",
    ],
    technologies: ["React", "Node.js", "Python", "Java", "PostgreSQL", "MongoDB", "AWS", "Docker"],
  },
  "saas-development": {
    title: "SaaS Development",
    description: "Build scalable, cloud-native SaaS platforms with modern architecture.",
    icon: Cloud,
    heroDescription: "Launch your software-as-a-service product with a robust, scalable platform designed for growth and seamless user experience.",
    features: [
      "Multi-tenant architecture design",
      "Subscription and billing management",
      "User authentication and authorization",
      "API-first development approach",
      "Auto-scaling infrastructure",
      "Analytics and reporting dashboards",
      "White-label capabilities",
      "Third-party integrations",
    ],
    process: [
      { step: 1, title: "Market Research", description: "Understanding your target market and competitive landscape." },
      { step: 2, title: "MVP Planning", description: "Defining core features for initial market validation." },
      { step: 3, title: "Architecture", description: "Designing scalable, secure multi-tenant infrastructure." },
      { step: 4, title: "Development", description: "Building the platform with focus on user experience." },
      { step: 5, title: "Launch", description: "Beta testing, feedback incorporation, and market launch." },
      { step: 6, title: "Scale", description: "Continuous improvement and feature expansion." },
    ],
    useCases: [
      "Project Management Platforms",
      "HR and Payroll Systems",
      "Marketing Automation Tools",
      "Collaboration Software",
      "CRM Platforms",
      "Learning Management Systems",
    ],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Redis", "Stripe", "AWS", "Kubernetes"],
  },
  "web-development": {
    title: "Web Application Development",
    description: "Modern web applications built with cutting-edge technologies.",
    icon: Code,
    heroDescription: "Create powerful, responsive web applications that deliver exceptional user experiences across all devices and platforms.",
    features: [
      "Responsive and mobile-first design",
      "Progressive Web App (PWA) capabilities",
      "SEO optimization built-in",
      "Performance optimization",
      "Accessibility compliance (WCAG)",
      "Cross-browser compatibility",
      "Real-time features and updates",
      "Secure authentication systems",
    ],
    process: [
      { step: 1, title: "Requirements", description: "Gathering detailed requirements and user stories." },
      { step: 2, title: "Design", description: "UI/UX design with prototypes and user testing." },
      { step: 3, title: "Development", description: "Front-end and back-end development with best practices." },
      { step: 4, title: "Testing", description: "Cross-browser testing and performance optimization." },
      { step: 5, title: "Launch", description: "Deployment with SEO setup and analytics integration." },
      { step: 6, title: "Iterate", description: "Continuous improvement based on user feedback." },
    ],
    useCases: [
      "E-commerce Platforms",
      "Content Management Systems",
      "Customer Portals",
      "Booking and Reservation Systems",
      "Social Networks",
      "Online Marketplaces",
    ],
    technologies: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Node.js", "GraphQL", "PostgreSQL"],
  },
  "mobile-development": {
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that engage users.",
    icon: Smartphone,
    heroDescription: "Extend your digital presence with mobile applications that deliver native performance and exceptional user experiences on iOS and Android.",
    features: [
      "iOS and Android development",
      "Cross-platform solutions (React Native, Flutter)",
      "Native performance optimization",
      "Offline functionality",
      "Push notifications",
      "App Store optimization",
      "Analytics integration",
      "Secure data handling",
    ],
    process: [
      { step: 1, title: "Strategy", description: "Platform selection and feature prioritization." },
      { step: 2, title: "Design", description: "Mobile-first UI/UX design following platform guidelines." },
      { step: 3, title: "Development", description: "Building with focus on performance and user experience." },
      { step: 4, title: "Testing", description: "Device testing, performance testing, and beta testing." },
      { step: 5, title: "Launch", description: "App store submission and launch strategy." },
      { step: 6, title: "Growth", description: "Updates, feature additions, and user engagement." },
    ],
    useCases: [
      "Consumer Applications",
      "Enterprise Mobile Solutions",
      "E-commerce Apps",
      "Healthcare Applications",
      "Fitness and Wellness Apps",
      "Social and Communication Apps",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "GraphQL", "Redux", "SQLite"],
  },
  "api-development": {
    title: "API Development & Integration",
    description: "Robust API solutions that connect systems and enable integrations.",
    icon: Database,
    heroDescription: "Build powerful APIs that enable seamless data exchange and integration across your entire digital ecosystem.",
    features: [
      "RESTful API design",
      "GraphQL implementation",
      "API documentation (OpenAPI/Swagger)",
      "Authentication and authorization",
      "Rate limiting and throttling",
      "Versioning strategies",
      "Third-party API integration",
      "Webhooks implementation",
    ],
    process: [
      { step: 1, title: "Analysis", description: "Understanding integration requirements and data flows." },
      { step: 2, title: "Design", description: "API architecture and endpoint design." },
      { step: 3, title: "Development", description: "Building APIs with security and performance in mind." },
      { step: 4, title: "Documentation", description: "Creating comprehensive API documentation." },
      { step: 5, title: "Testing", description: "API testing and security auditing." },
      { step: 6, title: "Deploy", description: "Deployment with monitoring and analytics." },
    ],
    useCases: [
      "System Integration",
      "Mobile App Backends",
      "Third-party Service Integration",
      "Data Synchronization",
      "Microservices Architecture",
      "Partner API Programs",
    ],
    technologies: ["Node.js", "Python", "GraphQL", "REST", "PostgreSQL", "Redis", "OAuth 2.0", "JWT"],
  },
  "cloud-hosting": {
    title: "Cloud Hosting & Deployment",
    description: "Enterprise-grade cloud infrastructure with 99.9% uptime guarantee.",
    icon: Cloud,
    heroDescription: "Deploy your applications on reliable, scalable cloud infrastructure with automated scaling and enterprise-grade security.",
    features: [
      "AWS, Azure, and GCP expertise",
      "Auto-scaling configuration",
      "Load balancing setup",
      "CDN integration",
      "Database management",
      "Backup and disaster recovery",
      "SSL/TLS configuration",
      "99.9% uptime SLA",
    ],
    process: [
      { step: 1, title: "Assessment", description: "Analyzing your infrastructure requirements." },
      { step: 2, title: "Architecture", description: "Designing optimal cloud architecture." },
      { step: 3, title: "Migration", description: "Seamless migration with minimal downtime." },
      { step: 4, title: "Optimization", description: "Performance and cost optimization." },
      { step: 5, title: "Security", description: "Implementing security best practices." },
      { step: 6, title: "Monitoring", description: "24/7 monitoring and alerting setup." },
    ],
    useCases: [
      "Web Application Hosting",
      "SaaS Platform Infrastructure",
      "E-commerce Solutions",
      "Data Analytics Platforms",
      "Media Streaming Services",
      "Enterprise Applications",
    ],
    technologies: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "CloudFlare", "Nginx"],
  },
  "devops": {
    title: "DevOps & CI/CD",
    description: "Streamline your development workflow with automated pipelines.",
    icon: Server,
    heroDescription: "Accelerate your software delivery with modern DevOps practices, automated pipelines, and infrastructure as code.",
    features: [
      "CI/CD pipeline setup",
      "Infrastructure as Code (IaC)",
      "Container orchestration",
      "Automated testing integration",
      "Deployment automation",
      "Environment management",
      "Monitoring and logging",
      "Security scanning integration",
    ],
    process: [
      { step: 1, title: "Audit", description: "Assessing current development and deployment processes." },
      { step: 2, title: "Strategy", description: "Defining DevOps roadmap and tool selection." },
      { step: 3, title: "Pipeline", description: "Building automated CI/CD pipelines." },
      { step: 4, title: "Infrastructure", description: "Implementing infrastructure as code." },
      { step: 5, title: "Training", description: "Team training and documentation." },
      { step: 6, title: "Optimize", description: "Continuous improvement and optimization." },
    ],
    useCases: [
      "Continuous Integration",
      "Continuous Deployment",
      "Infrastructure Automation",
      "Release Management",
      "Environment Provisioning",
      "Configuration Management",
    ],
    technologies: ["Jenkins", "GitLab CI", "GitHub Actions", "Docker", "Kubernetes", "Terraform", "Ansible", "Prometheus"],
  },
  "server-setup": {
    title: "Server Setup & Maintenance",
    description: "Professional server configuration and ongoing maintenance services.",
    icon: Server,
    heroDescription: "Ensure your servers are optimized, secure, and running smoothly with our professional setup and maintenance services.",
    features: [
      "Server provisioning and configuration",
      "Security hardening",
      "Performance optimization",
      "Regular updates and patching",
      "Backup configuration",
      "Monitoring setup",
      "Log management",
      "24/7 support available",
    ],
    process: [
      { step: 1, title: "Requirements", description: "Understanding your server and application needs." },
      { step: 2, title: "Provisioning", description: "Setting up and configuring servers." },
      { step: 3, title: "Security", description: "Implementing security measures and hardening." },
      { step: 4, title: "Optimization", description: "Performance tuning and optimization." },
      { step: 5, title: "Monitoring", description: "Setting up monitoring and alerting." },
      { step: 6, title: "Maintenance", description: "Ongoing maintenance and support." },
    ],
    useCases: [
      "Web Server Setup",
      "Database Server Configuration",
      "Application Server Management",
      "Mail Server Setup",
      "File Server Configuration",
      "Load Balancer Setup",
    ],
    technologies: ["Linux", "Windows Server", "Nginx", "Apache", "MySQL", "PostgreSQL", "Redis", "Elasticsearch"],
  },
  "performance": {
    title: "Performance Optimization",
    description: "Boost your application speed and efficiency with comprehensive optimization.",
    icon: Zap,
    heroDescription: "Maximize your application performance with thorough analysis, optimization strategies, and implementation of best practices.",
    features: [
      "Performance auditing",
      "Load testing",
      "Code optimization",
      "Database query optimization",
      "Caching implementation",
      "CDN configuration",
      "Image and asset optimization",
      "Core Web Vitals improvement",
    ],
    process: [
      { step: 1, title: "Audit", description: "Comprehensive performance analysis and benchmarking." },
      { step: 2, title: "Identify", description: "Identifying bottlenecks and optimization opportunities." },
      { step: 3, title: "Plan", description: "Creating optimization strategy and priorities." },
      { step: 4, title: "Optimize", description: "Implementing optimizations across the stack." },
      { step: 5, title: "Test", description: "Load testing and performance validation." },
      { step: 6, title: "Monitor", description: "Setting up ongoing performance monitoring." },
    ],
    useCases: [
      "E-commerce Speed Optimization",
      "SaaS Application Performance",
      "Mobile App Optimization",
      "Database Performance",
      "API Response Time Improvement",
      "SEO Performance Enhancement",
    ],
    technologies: ["Lighthouse", "WebPageTest", "New Relic", "Redis", "Varnish", "CloudFlare", "Webpack", "CDN"],
  },
  "cybersecurity": {
    title: "Cybersecurity Services",
    description: "Comprehensive security solutions to protect your digital assets.",
    icon: Shield,
    heroDescription: "Protect your business from cyber threats with our comprehensive security assessment, implementation, and monitoring services.",
    features: [
      "Security assessments and audits",
      "Penetration testing",
      "Vulnerability scanning",
      "Security policy development",
      "Incident response planning",
      "Compliance consulting (SOC 2, GDPR)",
      "Security awareness training",
      "24/7 security monitoring",
    ],
    process: [
      { step: 1, title: "Assessment", description: "Evaluating current security posture and risks." },
      { step: 2, title: "Analysis", description: "Identifying vulnerabilities and threat vectors." },
      { step: 3, title: "Strategy", description: "Developing security improvement roadmap." },
      { step: 4, title: "Implementation", description: "Deploying security controls and measures." },
      { step: 5, title: "Testing", description: "Validating security through penetration testing." },
      { step: 6, title: "Monitor", description: "Ongoing monitoring and incident response." },
    ],
    useCases: [
      "Security Assessments",
      "Penetration Testing",
      "Compliance Audits",
      "Incident Response",
      "Security Training",
      "Risk Management",
    ],
    technologies: ["OWASP", "Nessus", "Burp Suite", "Metasploit", "Splunk", "SIEM", "WAF", "IDS/IPS"],
  },
  "system-audits": {
    title: "System Audits",
    description: "In-depth analysis of your systems to identify improvements.",
    icon: Shield,
    heroDescription: "Get a comprehensive analysis of your existing systems with actionable recommendations for improvement and optimization.",
    features: [
      "Code quality review",
      "Architecture assessment",
      "Performance analysis",
      "Security scanning",
      "Technical debt identification",
      "Best practices evaluation",
      "Documentation review",
      "Detailed recommendations report",
    ],
    process: [
      { step: 1, title: "Scope", description: "Defining audit scope and objectives." },
      { step: 2, title: "Collect", description: "Gathering system information and access." },
      { step: 3, title: "Analyze", description: "Thorough analysis of all system components." },
      { step: 4, title: "Report", description: "Documenting findings and recommendations." },
      { step: 5, title: "Present", description: "Presenting findings to stakeholders." },
      { step: 6, title: "Plan", description: "Creating improvement roadmap." },
    ],
    useCases: [
      "Pre-acquisition Due Diligence",
      "Performance Troubleshooting",
      "Security Assessment",
      "Technical Debt Evaluation",
      "Modernization Planning",
      "Compliance Preparation",
    ],
    technologies: ["SonarQube", "ESLint", "Code Climate", "New Relic", "Datadog", "OWASP ZAP", "JMeter", "Artillery"],
  },
  "it-consulting": {
    title: "IT Consulting",
    description: "Strategic technology guidance to help you achieve business goals.",
    icon: Building,
    heroDescription: "Make informed technology decisions with expert guidance from our experienced consultants who understand both technology and business.",
    features: [
      "Technology strategy development",
      "Digital transformation planning",
      "Vendor evaluation and selection",
      "Project planning and estimation",
      "Technology roadmap creation",
      "Team augmentation advisory",
      "Process improvement consulting",
      "Technology stack recommendations",
    ],
    process: [
      { step: 1, title: "Discovery", description: "Understanding your business goals and challenges." },
      { step: 2, title: "Analysis", description: "Analyzing current state and opportunities." },
      { step: 3, title: "Strategy", description: "Developing technology strategy and roadmap." },
      { step: 4, title: "Planning", description: "Creating detailed implementation plans." },
      { step: 5, title: "Guide", description: "Supporting execution and decision-making." },
      { step: 6, title: "Review", description: "Regular reviews and strategy adjustments." },
    ],
    useCases: [
      "Digital Transformation",
      "Technology Strategy",
      "Vendor Selection",
      "Project Planning",
      "Team Building",
      "Process Optimization",
    ],
    technologies: ["Strategic Planning", "Agile", "Scrum", "ITIL", "Enterprise Architecture", "Cloud Strategy", "DevOps", "Security"],
  },
  "system-integration": {
    title: "System Integration",
    description: "Seamlessly connect disparate systems and applications.",
    icon: Database,
    heroDescription: "Create unified business workflows by seamlessly connecting your existing systems, applications, and data sources.",
    features: [
      "ERP integration",
      "CRM integration",
      "Data migration services",
      "API gateway implementation",
      "ETL pipeline development",
      "Real-time data synchronization",
      "Legacy system integration",
      "Third-party service integration",
    ],
    process: [
      { step: 1, title: "Mapping", description: "Mapping existing systems and data flows." },
      { step: 2, title: "Design", description: "Designing integration architecture." },
      { step: 3, title: "Develop", description: "Building integration connectors and pipelines." },
      { step: 4, title: "Test", description: "Testing data integrity and performance." },
      { step: 5, title: "Deploy", description: "Deploying integrations with monitoring." },
      { step: 6, title: "Support", description: "Ongoing maintenance and optimization." },
    ],
    useCases: [
      "ERP Implementation",
      "CRM Integration",
      "E-commerce Platform Integration",
      "Payment Gateway Integration",
      "Analytics Platform Integration",
      "Marketing Automation Integration",
    ],
    technologies: ["MuleSoft", "Dell Boomi", "Apache Kafka", "RabbitMQ", "REST APIs", "GraphQL", "ETL Tools", "Webhooks"],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = servicesData[slug]
  
  if (!service) {
    return {
      title: "Service Not Found | Nibble Tech",
    }
  }
  
  return {
    title: `${service.title} | Nibble Tech`,
    description: service.description,
  }
}

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }))
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicesData[slug]
  
  if (!service) {
    notFound()
  }
  
  const ServiceIcon = service.icon

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-header py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl">
            <Link 
              href="/services" 
              className="inline-flex items-center text-sm text-primary hover:text-primary/80 mb-6"
            >
              <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
              Back to Services
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <ServiceIcon className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-header-foreground sm:text-5xl text-balance">
              {service.title}
            </h1>
            <p className="mt-6 text-lg text-header-foreground/80 leading-relaxed">
              {service.heroDescription}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">
                  Get Started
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
          <h2 className="text-2xl font-bold text-heading mb-8">What We Deliver</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3 rounded-lg bg-card p-4 border border-border">
                <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-2xl font-bold text-heading mb-12">Our Process</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {service.process.map((step) => (
              <div key={step.step} className="relative">
                <div className="rounded-xl bg-popover p-6 border border-border h-full">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-heading mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-heading mb-6">Use Cases</h2>
              <div className="space-y-3">
                {service.useCases.map((useCase) => (
                  <div key={useCase} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-foreground">{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-heading mb-6">Technologies</h2>
              <div className="flex flex-wrap gap-3">
                {service.technologies.map((tech) => (
                  <span key={tech} className="rounded-lg bg-card px-4 py-2 text-sm font-medium text-foreground border border-border">
                    {tech}
                  </span>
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
            Contact us today for a free consultation and let&apos;s discuss how {service.title.toLowerCase()} can transform your business.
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
