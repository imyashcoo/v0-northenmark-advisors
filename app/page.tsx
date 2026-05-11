import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Advisory } from "@/components/advisory"
import { Sectors } from "@/components/sectors"
import { Transactions } from "@/components/transactions"
import { Philosophy } from "@/components/philosophy"
import { Insights } from "@/components/insights"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Advisory />
      <Sectors />
      <Philosophy />
      <Transactions />
      <Insights />
      <Contact />
      <Footer />
    </main>
  )
}
