"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown, Code, Cloud, Shield, Package, Smartphone, Server, Database, Zap, Lock, BarChart, Bell, CreditCard, ShoppingCart, Building, GraduationCap, Truck, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const servicesDropdown = {
  "Core Services": [
    { name: "Custom Software Development", href: "/services/custom-software", icon: Code },
    { name: "SaaS Development", href: "/services/saas-development", icon: Cloud },
    { name: "Web Application Development", href: "/services/web-development", icon: Code },
    { name: "Mobile App Development", href: "/services/mobile-development", icon: Smartphone },
    { name: "API Development & Integration", href: "/services/api-development", icon: Database },
  ],
  "Infrastructure & DevOps": [
    { name: "Cloud Hosting & Deployment", href: "/services/cloud-hosting", icon: Cloud },
    { name: "DevOps & CI/CD", href: "/services/devops", icon: Server },
    { name: "Server Setup & Maintenance", href: "/services/server-setup", icon: Server },
    { name: "Performance Optimization", href: "/services/performance", icon: Zap },
  ],
  "Security & Consulting": [
    { name: "Cybersecurity Services", href: "/services/cybersecurity", icon: Shield },
    { name: "System Audits", href: "/services/system-audits", icon: Shield },
    { name: "IT Consulting", href: "/services/it-consulting", icon: Building },
    { name: "System Integration", href: "/services/system-integration", icon: Database },
  ],
}

const productsDropdown = {
  "SaaS Platforms": [
    { name: "Inventory Management System", href: "/products/inventory-management", icon: Package },
    { name: "Rental Management System", href: "/products/rental-management", icon: Building },
    { name: "POS System", href: "/products/pos-system", icon: CreditCard },
    { name: "E-commerce Platform", href: "/products/ecommerce", icon: ShoppingCart },
  ],
  "Industry Solutions": [
    { name: "School Management System", href: "/products/school-management", icon: GraduationCap },
    { name: "Hospital Management System", href: "/products/hospital-management", icon: Building },
    { name: "Booking & Reservation System", href: "/products/booking-system", icon: Calendar },
    { name: "Delivery & Logistics Platform", href: "/products/logistics", icon: Truck },
  ],
  "Tools & APIs": [
    { name: "Authentication Service", href: "/products/authentication", icon: Lock },
    { name: "Payment Gateway Integration", href: "/products/payment-gateway", icon: CreditCard },
    { name: "Analytics Dashboard", href: "/products/analytics", icon: BarChart },
    { name: "Notification Service", href: "/products/notifications", icon: Bell },
  ],
}

const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", dropdown: servicesDropdown },
  { name: "Products", href: "/products", dropdown: productsDropdown },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 w-full bg-header text-header-foreground">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-xl font-bold text-primary-foreground">N</span>
          </div>
          <span className="text-xl font-bold">Nibble Tech</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-1">
          {navItems.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                  activeDropdown === item.name && "text-primary"
                )}
              >
                {item.name}
                {item.dropdown && (
                  <ChevronDown className={cn("h-4 w-4 transition-transform", activeDropdown === item.name && "rotate-180")} />
                )}
              </Link>

              {/* Mega Dropdown */}
              <AnimatePresence>
                {item.dropdown && activeDropdown === item.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
                  >
                    <div className="w-[700px] rounded-xl bg-popover p-6 shadow-2xl border border-border">
                      <div className="grid grid-cols-3 gap-6">
                        {Object.entries(item.dropdown).map(([category, links]) => (
                          <div key={category}>
                            <h3 className="mb-3 text-sm font-semibold text-heading">{category}</h3>
                            <ul className="space-y-2">
                              {links.map((link) => (
                                <li key={link.name}>
                                  <Link
                                    href={link.href}
                                    className="group flex items-center gap-3 rounded-lg p-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                                  >
                                    <link.icon className="h-5 w-5 text-primary" />
                                    <span>{link.name}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-header"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <MobileNavItem
                  key={item.name}
                  item={item}
                  onClose={() => setMobileMenuOpen(false)}
                />
              ))}
              <div className="pt-4">
                <Button asChild className="w-full bg-primary text-primary-foreground">
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Get a Quote</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function MobileNavItem({ item, onClose }: { item: typeof navItems[0]; onClose: () => void }) {
  const [isOpen, setIsOpen] = useState(false)

  if (!item.dropdown) {
    return (
      <Link
        href={item.href}
        onClick={onClose}
        className="block px-4 py-3 text-base font-medium hover:text-primary"
      >
        {item.name}
      </Link>
    )
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-4 py-3 text-base font-medium hover:text-primary"
      >
        {item.name}
        <ChevronDown className={cn("h-5 w-5 transition-transform", isOpen && "rotate-180")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-header/50 rounded-lg mx-2 mb-2">
              {Object.entries(item.dropdown).map(([category, links]) => (
                <div key={category} className="px-4 py-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">{category}</h4>
                  <ul className="space-y-1">
                    {links.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className="block py-2 text-sm text-header-foreground/80 hover:text-primary"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
