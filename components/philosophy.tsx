"use client"

import { motion } from "framer-motion"

const principles = [
  {
    statement: "We advise selectively.",
    description: "Quality over quantity. We partner with a limited number of clients to ensure dedicated attention and exceptional outcomes.",
  },
  {
    statement: "We structure deliberately.",
    description: "Every transaction is bespoke. We craft capital solutions tailored to the specific needs and objectives of each mandate.",
  },
  {
    statement: "We execute with conviction.",
    description: "Deep sector expertise and institutional relationships enable us to deliver on complex transactions with certainty.",
  },
]

export function Philosophy() {
  return (
    <section id="about" className="py-32 lg:py-48 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 lg:mb-32"
        >
          <span className="text-sm tracking-widest uppercase text-background/60">
            Philosophy
          </span>
          <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-6xl tracking-tight text-background">
            Our Approach
          </h2>
        </motion.div>

        {/* Principles */}
        <div className="space-y-24 lg:space-y-32">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
            >
              <div className="lg:col-span-7">
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-background leading-tight">
                  {principle.statement}
                </h3>
              </div>
              <div className="lg:col-span-5 lg:pt-4">
                <p className="text-lg lg:text-xl text-background/70 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
