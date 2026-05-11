"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const insights = [
  {
    category: "Private Credit",
    title: "The Evolution of Private Credit Markets",
    excerpt: "How direct lending and alternative credit strategies are reshaping institutional portfolios.",
    date: "Q1 2026",
  },
  {
    category: "Infrastructure",
    title: "Digital Infrastructure Investment Thesis",
    excerpt: "Data centers, fiber networks, and the capital requirements of digital transformation.",
    date: "Q4 2025",
  },
  {
    category: "Healthcare",
    title: "Healthcare Platform Consolidation Trends",
    excerpt: "Strategic rationale and valuation dynamics in hospital and healthcare services M&A.",
    date: "Q4 2025",
  },
  {
    category: "Sports",
    title: "Sports Franchise Valuations: A New Asset Class",
    excerpt: "Institutional capital allocation to professional sports and media rights evolution.",
    date: "Q3 2025",
  },
]

export function Insights() {
  return (
    <section id="insights" className="py-32 lg:py-48 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 lg:mb-32 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <span className="text-sm tracking-widest uppercase text-muted-foreground">
              Perspectives
            </span>
            <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-6xl tracking-tight text-foreground">
              Market Insights
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md lg:text-right">
            Proprietary perspectives on private markets, credit dynamics, and strategic opportunities.
          </p>
        </motion.div>

        {/* Insights grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border/50">
          {insights.map((insight, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-background p-8 lg:p-12 cursor-pointer hover:bg-secondary/20 transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs tracking-widest uppercase text-muted-foreground">
                  {insight.category}
                </span>
                <span className="text-xs text-muted-foreground/60">
                  {insight.date}
                </span>
              </div>
              
              <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-4 group-hover:text-foreground/80 transition-colors">
                {insight.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-8">
                {insight.excerpt}
              </p>

              <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                <span className="tracking-wide">Read Perspective</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
