import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { WhyChooseUs } from "@/components/why-choose-us"
import { FunFacts } from "@/components/fun-facts"
import { Projects } from "@/components/projects"
import { Testimonials } from "@/components/testimonials"
import { Process } from "@/components/process"
import { Contact } from "@/components/contact"
import { FAQ } from "@/components/faq"
import { Blog } from "@/components/blog"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <FunFacts />
      <Projects />
      <Testimonials />
      <Process />
      <Contact />
      <FAQ />
      <Blog />
      <Footer />
    </main>
  )
}
