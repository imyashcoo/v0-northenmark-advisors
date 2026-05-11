"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ChevronRight } from "lucide-react"

const sectors = [
  {
    name: "Startups & Growth Capital",
    description: "Early-stage to growth equity investments across technology and innovation-driven sectors.",
    focus: ["Seed to Series C", "Technology Ventures", "Growth Equity", "Founder Advisory"],
  },
  {
    name: "Manufacturing",
    description: "Industrial and manufacturing sector advisory for capital formation and strategic transactions.",
    focus: ["Industrial Assets", "Supply Chain", "Automation Capital", "Strategic Partnerships"],
  },
  {
    name: "Infrastructure",
    description: "Large-scale infrastructure investments and project finance across critical sectors.",
    focus: ["Project Finance", "Public-Private Partnerships", "Energy Infrastructure", "Digital Infrastructure"],
  },
  {
    name: "Real Estate",
    description: "Structured capital solutions across commercial, residential, and special situation real estate.",
    focus: ["Structured Capital", "Development Finance", "Special Situations", "Asset-level Advisory"],
  },
  {
    name: "Financial Services",
    description: "Strategic advisory for NBFCs, fintech platforms, and financial institutions.",
    focus: ["NBFC Advisory", "Capital Raise", "Strategic Partnerships", "Growth & Structured Capital"],
  },
  {
    name: "Debt Syndication",
    description: "Comprehensive debt solutions including senior debt, structured credit, and private credit.",
    focus: ["Senior Debt", "Structured Credit", "Private Credit", "Project Finance"],
  },
  {
    name: "Hospitality",
    description: "Capital advisory for hotels, resorts, and hospitality platforms.",
    focus: ["Expansion Capital", "Asset Financing", "Strategic Transactions", "Brand Partnerships"],
  },
  {
    name: "Healthcare",
    description: "Growth capital and strategic advisory for healthcare platforms and hospital systems.",
    focus: ["Growth Capital", "Hospital/Platform Advisory", "Strategic Investments", "Healthcare Technology"],
  },
  {
    name: "Sports Franchises",
    description: "Investment advisory for sports teams, leagues, and related infrastructure.",
    focus: ["Franchise Investments", "Sports Infrastructure", "Media & Rights Advisory", "Strategic Partnerships"],
  },
]

export function Sectors() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  return (
    <section id="sectors" className="py-32 lg:py-48">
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
            Sector Expertise
          </span>
          <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-6xl tracking-tight text-foreground">
            Focused Coverage
          </h2>
        </motion.div>

        {/* Sector grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-border/50">
          {sectors.map((sector, index) => (
            <motion.div
              key={sector.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="bg-background"
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full p-8 lg:p-10 text-left group hover:bg-secondary/30 transition-colors duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-3">
                      {sector.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed pr-4">
                      {sector.description}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 mt-1 ${
                      expandedIndex === index ? "rotate-90" : ""
                    }`}
                  />
                </div>

                {/* Expanded content */}
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedIndex === index ? "auto" : 0,
                    opacity: expandedIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 mt-6 border-t border-border/50">
                    <div className="flex flex-wrap gap-2">
                      {sector.focus.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 text-xs tracking-wide uppercase text-muted-foreground bg-secondary/50"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
