"use client"

import { Lightbulb, Palette, Code, Rocket, Workflow } from "lucide-react"

const steps = [
  {
    icon: Lightbulb,
    title: "Idea & Planning",
    description: "We start by understanding your vision, goals, and target audience to create a solid foundation.",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Our designers craft stunning visuals and intuitive interfaces that bring your brand to life.",
  },
  {
    icon: Code,
    title: "Development",
    description: "We build with clean, efficient code using the latest technologies for optimal performance.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "After thorough testing, we deploy your project and ensure everything runs smoothly.",
  },
]

export function Process() {
  return (
    <section className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background Glows */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] animate-glow-pulse" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Accent Lines */}
      <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-8 animate-electric-pulse">
            <Workflow className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">Our Process</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            How We <span className="cinematic-text">Work</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            A streamlined process designed for efficiency and results
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-28 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-primary/60 via-primary/40 to-primary/60 shadow-[0_0_20px_rgba(255,107,53,0.4)]" />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Step Number with Glow */}
                <div className="absolute -top-5 -left-3 w-10 h-10 rounded-full bg-primary text-primary-foreground text-lg font-bold flex items-center justify-center shadow-[0_0_30px_rgba(255,107,53,0.6)] z-20 group-hover:shadow-[0_0_50px_rgba(255,107,53,0.8)] transition-shadow duration-500">
                  {index + 1}
                </div>
                
                {/* Card */}
                <div className="bg-card/30 backdrop-blur-2xl rounded-2xl border border-border/40 p-8 pt-10 text-center transition-all duration-700 hover:border-primary/50 hover:shadow-[0_0_60px_rgba(255,107,53,0.15)] hover:-translate-y-2">
                  {/* Corner Accents */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-primary/20 group-hover:border-primary/50 transition-colors" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-primary/20 group-hover:border-primary/50 transition-colors" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-primary/20 group-hover:border-primary/50 transition-colors" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-primary/20 group-hover:border-primary/50 transition-colors" />

                  {/* Glow Effect */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  {/* Icon */}
                  <div className="relative z-10 w-18 h-18 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-[0_0_40px_rgba(255,107,53,0.5)] transition-all duration-500">
                    <step.icon className="w-9 h-9 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="relative z-10 text-xl font-bold mb-3">{step.title}</h3>
                  <p className="relative z-10 text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
