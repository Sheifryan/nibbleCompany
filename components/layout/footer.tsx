import Link from "next/link"
import { Facebook, Twitter, Linkedin, Github, Mail, Phone, MapPin } from "lucide-react"

const footerLinks = {
  Services: [
    { name: "Custom Software Development", href: "/services/custom-software" },
    { name: "SaaS Development", href: "/services/saas-development" },
    { name: "Web Application Development", href: "/services/web-development" },
    { name: "Mobile App Development", href: "/services/mobile-development" },
    { name: "Cloud Hosting", href: "/services/cloud-hosting" },
    { name: "IT Consulting", href: "/services/it-consulting" },
  ],
  Products: [
    { name: "Inventory Management", href: "/products/inventory-management" },
    { name: "POS System", href: "/products/pos-system" },
    { name: "E-commerce Platform", href: "/products/ecommerce" },
    { name: "School Management", href: "/products/school-management" },
    { name: "Analytics Dashboard", href: "/products/analytics" },
    { name: "All Products", href: "/products" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
    { name: "Pricing", href: "/pricing" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
}

const socialLinks = [
  { name: "Facebook", href: "#", icon: Facebook },
  { name: "Twitter", href: "#", icon: Twitter },
  { name: "LinkedIn", href: "#", icon: Linkedin },
  { name: "GitHub", href: "#", icon: Github },
]

export function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-primary-foreground">N</span>
              </div>
              <span className="text-xl font-bold">Nibble Tech</span>
            </Link>
            <p className="mt-4 text-sm text-footer-foreground/80 leading-relaxed max-w-sm">
              Your trusted technology partner for custom software development, SaaS solutions, and enterprise IT consulting. Transform your business with scalable digital solutions.
            </p>
            
            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <a href="mailto:hello@nibbletech.com" className="flex items-center gap-3 text-sm text-footer-foreground/80 hover:text-primary transition-colors">
                <Mail className="h-4 w-4 text-primary" />
                hello@nibbletech.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-sm text-footer-foreground/80 hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary" />
                +1 (234) 567-890
              </a>
              <div className="flex items-center gap-3 text-sm text-footer-foreground/80">
                <MapPin className="h-4 w-4 text-primary" />
                San Francisco, CA
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-footer-foreground/10 text-footer-foreground/80 transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">{category}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-footer-foreground/80 transition-colors hover:text-primary"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-footer-foreground/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-footer-foreground/60">
              &copy; {new Date().getFullYear()} Nibble Tech. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-sm text-footer-foreground/60 hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-footer-foreground/60 hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
