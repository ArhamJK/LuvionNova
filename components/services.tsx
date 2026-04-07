"use client"

import { Palette, Code, ArrowUpRight, Layers, Cpu } from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Graphic Designing",
    description: "From brand identities to marketing materials, we create visually stunning designs that communicate your message effectively and leave lasting impressions.",
    features: ["Brand Identity", "UI/UX Design", "Marketing Materials", "Social Media Graphics"],
  },
  {
    icon: Code,
    title: "Web Development",
    description: "We build fast, scalable, and secure websites that not only look great but also deliver exceptional user experiences across all devices.",
    features: ["Custom Websites", "E-commerce Solutions", "Web Applications", "Performance Optimization"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      {/* Dramatic Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[200px] animate-glow-pulse" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '1.5s' }} />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-500/10 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: '3s' }} />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,107,53,0.5) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,107,53,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Accent Lines */}
      <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-8 animate-electric-pulse">
            <Layers className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">Our Services</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            What We <span className="cinematic-text">Offer</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive creative and development solutions tailored to elevate your brand
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-card/30 backdrop-blur-2xl rounded-3xl border border-border/40 p-10 md:p-12 overflow-hidden transition-all duration-700 hover:border-primary/60 hover:shadow-[0_0_80px_rgba(255,107,53,0.2),_0_0_120px_rgba(255,107,53,0.1)]"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />
              <div className="absolute top-0 right-0 w-20 h-20 border-r-2 border-t-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-l-2 border-b-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />
              
              {/* Glow Effect */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute bottom-0 left-0 w-60 h-60 bg-orange-500/15 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Sweep Light Effect */}
              <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100">
                <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-beam-sweep" />
              </div>
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:shadow-[0_0_50px_rgba(255,107,53,0.6)] transition-all duration-500">
                  <service.icon className="w-10 h-10 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                
                {/* Title */}
                <h3 className="text-3xl md:text-4xl font-bold mb-5 flex items-center gap-4">
                  {service.title}
                  <ArrowUpRight className="w-7 h-7 text-primary opacity-0 -translate-y-2 translate-x-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-500" />
                </h3>
                
                {/* Description */}
                <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                  {service.description}
                </p>
                
                {/* Features */}
                <div className="flex flex-wrap gap-3">
                  {service.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 text-sm bg-primary/5 rounded-full text-muted-foreground border border-primary/20 group-hover:border-primary/40 group-hover:bg-primary/10 transition-all duration-500"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="mt-20 flex items-center justify-center gap-6 opacity-30">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-primary" />
          <Cpu className="w-5 h-5 text-primary" />
          <div className="w-32 h-px bg-primary" />
          <Cpu className="w-5 h-5 text-primary" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-primary" />
        </div>
      </div>
    </section>
  )
}
