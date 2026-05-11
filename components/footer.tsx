"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#advisory", label: "Advisory" },
  { href: "#sectors", label: "Sectors" },
  { href: "#transactions", label: "Transactions" },
  { href: "#insights", label: "Insights" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="py-16 lg:py-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Logo and tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <Link href="/" className="flex items-baseline gap-1">
              <span className="text-xl font-semibold tracking-tight text-foreground">
                Northernmark
              </span>
              <span className="text-xl font-light tracking-tight text-foreground">
                Advisors
              </span>
            </Link>
            <p className="mt-4 text-muted-foreground">
              Strategic Capital. Trusted Advice.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <nav className="grid grid-cols-2 gap-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 lg:text-right"
          >
            <p className="text-sm text-muted-foreground">
              By Invitation
            </p>
            <p className="mt-1 text-sm text-muted-foreground/60">
              sanjay@northernmarkadvisors.com
            </p>
            <p className="mt-1 text-sm text-muted-foreground/60">
              +91 9871759935
            </p>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 lg:mt-24 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} Northernmark Advisors. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors">
              Terms
            </Link>
            <Link href="#" className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors">
              Disclosures
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
