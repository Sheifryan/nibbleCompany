import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Linkedin,
  Twitter,
  Facebook,
  Bookmark,
} from "lucide-react"

const blogPosts: Record<
  string,
  {
    title: string
    excerpt: string
    category: string
    author: string
    authorRole: string
    authorBio: string
    date: string
    readTime: string
    content: string[]
  }
> = {
  "future-of-enterprise-software-2026": {
    title: "The Future of Enterprise Software: Trends Shaping 2026 and Beyond",
    excerpt:
      "Explore the key technology trends that are transforming enterprise software development, from AI integration to edge computing and beyond.",
    category: "Industry Trends",
    author: "Sarah Chen",
    authorRole: "Chief Technology Officer",
    authorBio:
      "Sarah has over 15 years of experience in software architecture and enterprise solutions. She leads our technical strategy and innovation initiatives.",
    date: "January 15, 2026",
    readTime: "8 min read",
    content: [
      "The enterprise software landscape is undergoing a fundamental transformation. As we move through 2026, several key trends are reshaping how organizations build, deploy, and maintain their software systems.",
      "## AI-First Development",
      "Artificial intelligence is no longer an add-on feature—it is becoming the foundation of enterprise software. From automated code generation to intelligent testing and deployment, AI is embedded throughout the software development lifecycle.",
      "Organizations that embrace AI-first development are seeing dramatic improvements in productivity. Our data shows that teams using AI-assisted development tools are shipping features 40% faster while maintaining higher code quality.",
      "## Edge Computing Goes Mainstream",
      "With the proliferation of IoT devices and the need for real-time processing, edge computing has moved from experimental to essential. Enterprise applications are increasingly designed with edge-first architectures that process data closer to where it is generated.",
      "This shift has profound implications for application architecture. Developers must now think about distributed state management, offline-first capabilities, and intelligent data synchronization across edge nodes and central systems.",
      "## The Rise of Platform Engineering",
      "Platform engineering has emerged as a critical discipline, bridging the gap between development and operations. Internal developer platforms (IDPs) are becoming standard, providing self-service capabilities that empower development teams while maintaining governance and security.",
      "The best platform teams are treating their internal platforms as products, with dedicated product managers, user research, and continuous iteration based on developer feedback.",
      "## Security as a First-Class Citizen",
      "Security is no longer an afterthought or a separate concern—it is integrated into every aspect of software development. Zero-trust architectures, automated security testing, and continuous compliance monitoring are becoming standard practices.",
      "The shift-left security movement has matured, with security considerations driving architectural decisions from the earliest stages of design.",
      "## Sustainability in Software",
      "Environmental sustainability is emerging as a key consideration in enterprise software. Organizations are increasingly measuring and optimizing the carbon footprint of their applications, from efficient algorithms to green hosting solutions.",
      "## Looking Ahead",
      "As we look toward the future, one thing is clear: the pace of change is only accelerating. Organizations that embrace these trends and invest in modern software practices will be well-positioned to thrive in the digital economy.",
    ],
  },
  "microservices-vs-monolith": {
    title: "Microservices vs Monolith: Choosing the Right Architecture",
    excerpt:
      "A comprehensive guide to help you decide between microservices and monolithic architecture for your next project.",
    category: "Architecture",
    author: "Michael Torres",
    authorRole: "Lead Architect",
    authorBio:
      "Michael specializes in distributed systems and has helped dozens of organizations design and implement scalable software architectures.",
    date: "January 12, 2026",
    readTime: "6 min read",
    content: [
      "One of the most important architectural decisions you will make is whether to build a monolithic application or a microservices-based system. Both approaches have their merits, and the right choice depends on your specific context.",
      "## Understanding Monolithic Architecture",
      "A monolithic architecture packages all application components into a single deployable unit. All code runs in the same process, shares the same database, and scales as a single unit.",
      "Monoliths are often the right starting point for new projects. They are simpler to develop, test, and deploy. There is less operational overhead, and the development team can move quickly without worrying about distributed systems complexity.",
      "## The Case for Microservices",
      "Microservices architecture decomposes an application into small, independent services that communicate over well-defined APIs. Each service can be developed, deployed, and scaled independently.",
      "Microservices shine when you have multiple teams working on a large application, when different components have different scaling requirements, or when you need to use different technologies for different parts of your system.",
      "## Making the Decision",
      "Consider these factors when choosing your architecture: team size and structure, scaling requirements, deployment frequency, and operational maturity. Start with the simplest architecture that meets your needs, and evolve as requirements change.",
    ],
  },
  "securing-cloud-infrastructure": {
    title: "Best Practices for Securing Your Cloud Infrastructure",
    excerpt:
      "Essential security measures every organization should implement to protect their cloud-based applications and data.",
    category: "Security",
    author: "Emily Watson",
    authorRole: "Security Engineer",
    authorBio:
      "Emily is a certified cloud security professional with expertise in AWS, Azure, and GCP security architectures.",
    date: "January 10, 2026",
    readTime: "7 min read",
    content: [
      "Cloud security requires a fundamentally different approach than traditional on-premises security. The shared responsibility model means organizations must actively secure their workloads while the cloud provider secures the underlying infrastructure.",
      "## Identity and Access Management",
      "IAM is the foundation of cloud security. Implement the principle of least privilege, use strong authentication including MFA, and regularly audit access permissions. Consider implementing just-in-time access for sensitive operations.",
      "## Network Security",
      "Design your network with security in mind. Use VPCs to isolate workloads, implement security groups and network ACLs, and encrypt traffic in transit. Consider using private endpoints to keep traffic off the public internet.",
      "## Data Protection",
      "Encrypt data at rest and in transit. Use managed key services for encryption key management, and implement proper backup and disaster recovery procedures. Classify your data and apply appropriate controls based on sensitivity.",
      "## Monitoring and Incident Response",
      "Implement comprehensive logging and monitoring. Use cloud-native security tools to detect threats, and have a well-documented incident response plan. Regularly test your response procedures through tabletop exercises.",
    ],
  },
}

const relatedPosts = [
  {
    slug: "microservices-vs-monolith",
    title: "Microservices vs Monolith: Choosing the Right Architecture",
    category: "Architecture",
    readTime: "6 min read",
  },
  {
    slug: "securing-cloud-infrastructure",
    title: "Best Practices for Securing Your Cloud Infrastructure",
    category: "Security",
    readTime: "7 min read",
  },
  {
    slug: "ai-powered-development",
    title: "How AI is Revolutionizing Software Development",
    category: "AI & ML",
    readTime: "5 min read",
  },
]

export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({ slug }))
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = blogPosts[slug] || blogPosts["future-of-enterprise-software-2026"]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-header py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <Link
              href="/blog"
              className="inline-flex items-center text-header-foreground/80 hover:text-header-foreground mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>

            <div className="max-w-3xl">
              <Badge className="mb-4 bg-accent/20 text-accent-foreground hover:bg-accent/30 border-0">
                {post.category}
              </Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-header-foreground mb-6 text-balance">
                {post.title}
              </h1>
              <p className="text-xl text-header-foreground/80 mb-8 text-pretty">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-header-foreground/80">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-[1fr_300px] gap-12">
              {/* Main Content */}
              <article className="prose prose-lg max-w-none">
                {post.content.map((paragraph, index) => {
                  if (paragraph.startsWith("## ")) {
                    return (
                      <h2
                        key={index}
                        className="text-2xl font-bold text-heading mt-8 mb-4"
                      >
                        {paragraph.replace("## ", "")}
                      </h2>
                    )
                  }
                  return (
                    <p key={index} className="text-foreground/80 leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  )
                })}
              </article>

              {/* Sidebar */}
              <aside className="space-y-8">
                {/* Author Card */}
                <div className="bg-muted p-6 rounded-xl border border-border sticky top-24">
                  <h3 className="font-semibold text-heading mb-4">About the Author</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-heading">{post.author}</p>
                      <p className="text-sm text-muted-foreground">{post.authorRole}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{post.authorBio}</p>
                </div>

                {/* Share */}
                <div className="bg-muted p-6 rounded-xl border border-border">
                  <h3 className="font-semibold text-heading mb-4">Share this Article</h3>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon">
                      <Twitter className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Facebook className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Bookmark className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl lg:text-3xl font-bold text-heading mb-8">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                  <article className="bg-white p-6 rounded-xl border border-border hover:border-accent/50 hover:shadow-lg transition-all group">
                    <Badge variant="secondary" className="mb-3 text-xs">
                      {relatedPost.category}
                    </Badge>
                    <h3 className="font-semibold text-heading group-hover:text-accent transition-colors mb-2 text-balance">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {relatedPost.readTime}
                    </p>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-header">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-header-foreground mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-header-foreground/80 max-w-xl mx-auto mb-8">
              Let us help you implement the strategies discussed in this article.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contact">Get in Touch</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-header-foreground/20 text-header-foreground hover:bg-header-foreground/10 bg-transparent">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
