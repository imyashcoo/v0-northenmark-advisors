"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "$2.5B+", label: "Capital Raised" },
  { value: "85+", label: "Transactions Advised" },
  { value: "9", label: "Sector Verticals" },
  { value: "12+", label: "Years Experience" },
]

const transactions = [
  {
    type: "Capital Raise",
    sector: "Real Estate",
    description: "Structured equity placement for mixed-use development platform",
    status: "Completed",
  },
  {
    type: "Debt Syndication",
    sector: "Infrastructure",
    description: "Senior debt arrangement for renewable energy portfolio",
    status: "Completed",
  },
  {
    type: "Strategic Advisory",
    sector: "Healthcare",
    description: "Platform acquisition advisory for regional hospital network",
    status: "Completed",
  },
  {
    type: "Growth Capital",
    sector: "Financial Services",
    description: "Series C equity raise for digital lending platform",
    status: "Completed",
  },
  {
    type: "Transaction Advisory",
    sector: "Hospitality",
    description: "Sale-side advisory for luxury resort portfolio",
    status: "Completed",
  },
  {
    type: "Structured Finance",
    sector: "Manufacturing",
    description: "Asset-backed financing for industrial equipment fleet",
    status: "Completed",
  },
]

export function Transactions() {
  return (
    <section id="transactions" className="py-32 lg:py-48">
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
            Track Record
          </span>
          <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-6xl tracking-tight text-foreground">
            Selected Transactions
          </h2>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-24 lg:mb-32 pb-16 lg:pb-24 border-b border-border/50"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center lg:text-left"
            >
              <div className="font-serif text-4xl lg:text-5xl xl:text-6xl text-foreground">
                {stat.value}
              </div>
              <div className="mt-2 text-sm tracking-wide uppercase text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Transaction tombstones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {transactions.map((transaction, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group p-8 lg:p-10 border border-border/50 hover:border-foreground/20 transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs tracking-widest uppercase text-muted-foreground">
                  {transaction.sector}
                </span>
                <span className="text-xs tracking-wide text-muted-foreground/60">
                  {transaction.status}
                </span>
              </div>
              <h3 className="font-serif text-lg lg:text-xl text-foreground mb-3">
                {transaction.type}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {transaction.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Private mandates note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-muted-foreground/60 italic">
            Select transactions shown. Additional mandates available upon request.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
