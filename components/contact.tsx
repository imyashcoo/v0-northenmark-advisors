"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-32 lg:py-48">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column - Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-sm tracking-widest uppercase text-muted-foreground">
              By Introduction or Inquiry
            </span>
            <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-6xl tracking-tight text-foreground">
              Discuss Your Next Opportunity
            </h2>
            <p className="mt-8 text-muted-foreground leading-relaxed max-w-md">
              We welcome inquiries from principals, sponsors, and institutions 
              seeking strategic capital advisory.
            </p>

            <div className="mt-12 pt-12 border-t border-border/50">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground">General Inquiries</span>
                  <br />
                  sanjay@northernmarkadvisors.com
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground">New Mandates</span>
                  <br />
                  sanjay@northernmarkadvisors.com
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground">Phone</span>
                  <br />
                  +91 9871759935
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right column - Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="name" className="block text-sm tracking-wide text-foreground mb-3">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-0 py-3 bg-transparent border-b border-border focus:border-foreground outline-none transition-colors text-foreground placeholder:text-muted-foreground/50"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm tracking-wide text-foreground mb-3">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-0 py-3 bg-transparent border-b border-border focus:border-foreground outline-none transition-colors text-foreground placeholder:text-muted-foreground/50"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="organization" className="block text-sm tracking-wide text-foreground mb-3">
                  Organization
                </label>
                <input
                  type="text"
                  id="organization"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full px-0 py-3 bg-transparent border-b border-border focus:border-foreground outline-none transition-colors text-foreground placeholder:text-muted-foreground/50"
                  placeholder="Company or institution"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm tracking-wide text-foreground mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-0 py-3 bg-transparent border-b border-border focus:border-foreground outline-none transition-colors text-foreground placeholder:text-muted-foreground/50 resize-none"
                  placeholder="Brief description of your inquiry"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-4 px-8 py-4 bg-foreground text-background text-sm tracking-wider uppercase hover:bg-foreground/90 transition-all duration-300"
              >
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
