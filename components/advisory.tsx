"use client"

import { motion } from "framer-motion"

const services = [
  {
    number: "01",
    title: "Capital Raising",
    description: "Comprehensive equity and structured capital solutions across the capital stack for growth and expansion objectives.",
  },
  {
    number: "02",
    title: "Debt Syndication",
    description: "Senior debt, mezzanine, and structured credit arrangements with institutional lenders and private credit providers.",
  },
  {
    number: "03",
    title: "Investment Advisory",
    description: "Strategic counsel on capital deployment, portfolio construction, and investment thesis development.",
  },
  {
    number: "04",
    title: "Transaction Advisory",
    description: "End-to-end transaction support including due diligence, valuation, negotiation, and execution.",
  },
  {
    number: "05",
    title: "Structured Finance",
    description: "Bespoke financing structures for complex assets, projects, and special situations.",
  },
  {
    number: "06",
    title: "Strategic Advisory",
    description: "Board-level strategic counsel on corporate development, partnerships, and market positioning.",
  },
]

export function Advisory() {
  return (
    <section id="advisory" className="py-32 lg:py-48 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 lg:mb-32"
        >
          <span className="text-sm tracking-widest uppercase text-muted-foreground">
            Advisory Services
          </span>
          <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-6xl tracking-tight text-foreground max-w-3xl">
            Comprehensive Capital Solutions
          </h2>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 lg:gap-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <span className="text-sm text-muted-foreground/60 tracking-widest">
                {service.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl lg:text-3xl text-foreground">
                {service.title}
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 w-12 h-px bg-foreground/20 group-hover:w-24 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
