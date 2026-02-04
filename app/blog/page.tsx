import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Search, Calendar, Clock, User, TrendingUp, Sparkles } from "lucide-react"

const featuredPost = {
  slug: "future-of-enterprise-software-2026",
  title: "The Future of Enterprise Software: Trends Shaping 2026 and Beyond",
  excerpt:
    "Explore the key technology trends that are transforming enterprise software development, from AI integration to edge computing and beyond.",
  category: "Industry Trends",
  author: "Sarah Chen",
  authorRole: "CTO",
  date: "January 15, 2026",
  readTime: "8 min read",
  image: "/blog/featured.jpg",
  featured: true,
}

const blogPosts = [
  {
    slug: "microservices-vs-monolith",
    title: "Microservices vs Monolith: Choosing the Right Architecture",
    excerpt:
      "A comprehensive guide to help you decide between microservices and monolithic architecture for your next project.",
    category: "Architecture",
    author: "Michael Torres",
    date: "January 12, 2026",
    readTime: "6 min read",
    trending: true,
  },
  {
    slug: "securing-cloud-infrastructure",
    title: "Best Practices for Securing Your Cloud Infrastructure",
    excerpt:
      "Essential security measures every organization should implement to protect their cloud-based applications and data.",
    category: "Security",
    author: "Emily Watson",
    date: "January 10, 2026",
    readTime: "7 min read",
  },
  {
    slug: "ai-powered-development",
    title: "How AI is Revolutionizing Software Development",
    excerpt:
      "From code generation to testing automation, discover how AI tools are changing the way we build software.",
    category: "AI & ML",
    author: "David Park",
    date: "January 8, 2026",
    readTime: "5 min read",
    trending: true,
  },
  {
    slug: "scaling-saas-applications",
    title: "Scaling SaaS Applications: Lessons from 10x Growth",
    excerpt:
      "Real-world strategies and technical decisions that enabled our clients to scale their SaaS platforms efficiently.",
    category: "SaaS",
    author: "Sarah Chen",
    date: "January 5, 2026",
    readTime: "9 min read",
  },
  {
    slug: "devops-best-practices",
    title: "Modern DevOps: CI/CD Pipelines That Actually Work",
    excerpt:
      "Practical tips for building reliable, fast, and maintainable continuous integration and deployment pipelines.",
    category: "DevOps",
    author: "Alex Rivera",
    date: "January 3, 2026",
    readTime: "6 min read",
  },
  {
    slug: "api-design-principles",
    title: "Designing APIs That Developers Love",
    excerpt:
      "Key principles and patterns for creating intuitive, well-documented, and performant APIs.",
    category: "Development",
    author: "Michael Torres",
    date: "December 28, 2025",
    readTime: "7 min read",
  },
]

const categories = [
  "All Posts",
  "Architecture",
  "Security",
  "AI & ML",
  "SaaS",
  "DevOps",
  "Development",
  "Industry Trends",
]

export default function BlogPage() {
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
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm text-header-foreground/80">Insights & Expert Perspectives</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-header-foreground mb-6 text-balance leading-tight">
              Knowledge Hub
            </h1>
            <p className="text-xl md:text-2xl text-header-foreground/80 max-w-3xl mx-auto mb-10 text-pretty font-light">
              Discover in-depth articles, expert perspectives, and practical guides on software development, technology trends, and digital transformation.
            </p>

            {/* Search */}
            <div className="max-w-xl mx-auto relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-header-foreground/40 group-focus-within:text-accent transition-colors" />
              <Input
                placeholder="Search articles..."
                className="pl-12 h-14 bg-white/10 border border-white/20 text-header-foreground placeholder:text-header-foreground/40 rounded-xl focus:border-accent/50 focus:bg-white/15 transition-all"
              />
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-6 border-b border-border bg-background/95 backdrop-blur sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category, index) => (
                <Button
                  key={category}
                  variant={index === 0 ? "default" : "outline"}
                  size="sm"
                  className="whitespace-nowrap rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-semibold text-heading mb-8">Featured Story</h2>
            
            <Link href={`/blog/${featuredPost.slug}`}>
              <div className="grid lg:grid-cols-3 gap-0 bg-white rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-300 group shadow-sm hover:shadow-xl">
                <div className="lg:col-span-1 aspect-video lg:aspect-auto bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="text-muted-foreground text-sm font-medium relative z-10">Featured Image</span>
                </div>
                
                <div className="lg:col-span-2 p-8 lg:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-accent/10 text-accent hover:bg-accent/20 border-0 rounded-full">
                        {featuredPost.category}
                      </Badge>
                      <Badge variant="outline" className="rounded-full flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        Featured
                      </Badge>
                    </div>
                    
                    <h2 className="text-2xl lg:text-4xl font-bold text-heading mb-4 group-hover:text-accent transition-colors text-balance leading-tight">
                      {featuredPost.title}
                    </h2>
                    
                    <p className="text-foreground/70 mb-8 text-lg text-pretty leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex flex-wrap items-center gap-6 text-sm text-foreground/60 mb-6 pb-6 border-t border-border/50">
                      <span className="flex items-center gap-2 pt-6">
                        <User className="w-4 h-4" />
                        <span className="font-medium">{featuredPost.author}</span>
                        <span className="text-foreground/40">{featuredPost.authorRole}</span>
                      </span>
                      <span className="flex items-center gap-2 pt-6">
                        <Calendar className="w-4 h-4" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-2 pt-6">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    
                    <span className="inline-flex items-center text-accent font-semibold text-base group-hover:gap-3 transition-all">
                      Read Full Article
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-14">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-heading mb-2">
                  Latest Articles
                </h2>
                <p className="text-foreground/60">
                  Discover our latest insights and expert perspectives
                </p>
              </div>
              <p className="text-sm font-semibold text-accent mt-4 md:mt-0">
                {blogPosts.length} articles published
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <article className="bg-white rounded-xl border border-border overflow-hidden hover:border-accent hover:shadow-2xl transition-all duration-300 group h-full flex flex-col">
                    <div className="relative aspect-video bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-heading/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <span className="text-muted-foreground text-sm font-medium relative z-10">
                        Article Image
                      </span>
                      {post.trending && (
                        <div className="absolute top-4 right-4 z-20">
                          <Badge className="bg-accent text-white border-0 rounded-full flex items-center gap-1 px-3">
                            <TrendingUp className="w-3 h-3" />
                            Trending
                          </Badge>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6 flex flex-col flex-1">
                      <Badge
                        variant="secondary"
                        className="w-fit mb-4 text-xs rounded-full"
                      >
                        {post.category}
                      </Badge>
                      
                      <h3 className="text-lg font-semibold text-heading mb-3 group-hover:text-accent transition-colors text-balance leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-foreground/60 text-sm mb-6 flex-1 text-pretty line-clamp-2">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-foreground/50 pt-6 border-t border-border/50">
                        <span className="font-medium text-foreground/70">{post.author}</span>
                        <span className="flex items-center gap-4">
                          <span>{post.date}</span>
                          <span>{post.readTime}</span>
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-16">
              <Button size="lg" variant="outline" className="rounded-full px-8 bg-transparent">
                Load More Articles
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-24 bg-header relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold text-header-foreground mb-5 text-balance leading-tight">
                Don't Miss Future Insights
              </h2>
              <p className="text-header-foreground/80 text-lg mb-10 text-pretty">
                Get the latest articles, tutorials, and industry insights delivered directly to your inbox. No spam, unsubscribe anytime.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  className="h-14 bg-white/10 border border-white/20 text-header-foreground placeholder:text-header-foreground/50 rounded-xl focus:border-accent/50 focus:bg-white/15 transition-all"
                />
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl h-14 px-8 whitespace-nowrap font-semibold">
                  Subscribe
                </Button>
              </div>
              
              <p className="text-header-foreground/50 text-sm mt-6">
                ✓ No spam. ✓ Unsubscribe anytime. ✓ 100% free.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
