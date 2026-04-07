"use client"

import { Paintbrush, Rocket, Users, HeadphonesIcon, Award } from "lucide-react"

const reasons = [
  {
    icon: Paintbrush,
    title: "Modern & Clean Design",
    description: "We follow the latest design trends while maintaining timeless aesthetics that keep your brand relevant.",
  },
  {
    icon: Rocket,
    title: "Fast & Scalable Development",
    description: "Built with performance in mind, our solutions are optimized for speed and ready to grow with your business.",
  },
  {
    icon: Users,
    title: "Client-Focused Workflow",
    description: "Your vision drives our process. We collaborate closely with you at every stage to ensure perfect alignment.",
  },
  {
    icon: HeadphonesIcon,
    title: "Reliable Support",
    description: "Our commitment continues beyond delivery. Count on us for ongoing support and maintenance.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background Glows */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] animate-glow-pulse" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,107,53,0.4) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,107,53,0.4) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      {/* Accent Lines */}
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-8 animate-electric-pulse">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">Why Choose Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            What Sets Us <span className="cinematic-text">Apart</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            We combine creativity, technology, and dedication to deliver exceptional results
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative bg-card/30 backdrop-blur-2xl rounded-2xl border border-border/40 p-8 text-center transition-all duration-700 hover:border-primary/50 hover:shadow-[0_0_60px_rgba(255,107,53,0.15)] hover:-translate-y-2"
            >
              {/* Corner Accents */}
              <div className="absolute top-2 left-2 w-5 h-5 border-l border-t border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />
              <div className="absolute top-2 right-2 w-5 h-5 border-r border-t border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />
              <div className="absolute bottom-2 left-2 w-5 h-5 border-l border-b border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />
              <div className="absolute bottom-2 right-2 w-5 h-5 border-r border-b border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />

              {/* Glow Effect */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Icon */}
              <div className="relative z-10 w-16 h-16 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-[0_0_40px_rgba(255,107,53,0.5)] transition-all duration-500">
                <reason.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              
              {/* Content */}
              <h3 className="relative z-10 text-xl font-bold mb-3">{reason.title}</h3>
              <p className="relative z-10 text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
