"use client"

import { HelpCircle } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What services does Luvion Nova offer?",
    answer: "We specialize in graphic designing and web development. Our services include brand identity design, UI/UX design, marketing materials, custom websites, e-commerce solutions, and web applications.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while a comprehensive brand identity or complex web application could take 6-12 weeks. We provide detailed timelines during our initial consultation.",
  },
  {
    question: "What is your pricing structure?",
    answer: "We offer customized pricing based on project requirements. We provide detailed quotes after understanding your needs during our discovery call. Our pricing is transparent with no hidden fees.",
  },
  {
    question: "Do you offer ongoing support after project completion?",
    answer: "Yes! We provide ongoing maintenance and support packages to ensure your project continues to perform optimally. This includes updates, security patches, and technical assistance.",
  },
  {
    question: "Can you work with clients internationally?",
    answer: "Absolutely! We work with clients from around the world. Our communication tools and flexible scheduling allow us to collaborate effectively regardless of location or time zone.",
  },
  {
    question: "What technologies do you use for web development?",
    answer: "We use modern technologies including React, Next.js, TypeScript, and Tailwind CSS. Our tech stack is chosen to ensure fast, scalable, and maintainable solutions for our clients.",
  },
]

export function FAQ() {
  return (
    <section className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] animate-glow-pulse" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Accent Lines */}
      <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-8 animate-electric-pulse">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">FAQs</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Frequently Asked <span className="cinematic-text">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Got questions? We&apos;ve got answers.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="space-y-5">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card/30 backdrop-blur-2xl rounded-xl border border-border/40 px-8 data-[state=open]:border-primary/50 data-[state=open]:shadow-[0_0_40px_rgba(255,107,53,0.15)] transition-all duration-500"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6 text-lg font-medium hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
