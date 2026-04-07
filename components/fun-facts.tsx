"use client"

import { useEffect, useRef, useState } from "react"
import { Briefcase, Smile, Clock, Cpu, BarChart3 } from "lucide-react"

const stats = [
  { icon: Briefcase, value: 150, suffix: "+", label: "Projects Completed" },
  { icon: Smile, value: 120, suffix: "+", label: "Happy Clients" },
  { icon: Clock, value: 5, suffix: "+", label: "Years of Experience" },
  { icon: Cpu, value: 30, suffix: "+", label: "Technologies Used" },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-bold cinematic-text">
      {count}{suffix}
    </div>
  )
}

export function FunFacts() {
  return (
    <section className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      {/* Dramatic Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-primary/10 rounded-full blur-[200px] animate-glow-pulse" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[150px] animate-glow-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-red-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Horizontal Lines */}
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,107,53,0.5) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,107,53,0.5) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-8 animate-electric-pulse">
            <BarChart3 className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">Fun Facts</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Numbers That <span className="cinematic-text">Speak</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Our track record of delivering excellence
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative bg-card/30 backdrop-blur-2xl rounded-2xl border border-border/40 p-10 text-center group hover:border-primary/50 transition-all duration-700 hover:shadow-[0_0_60px_rgba(255,107,53,0.2)]"
            >
              {/* Corner Accents */}
              <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-primary/30 group-hover:border-primary/60 transition-colors" />
              <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-primary/30 group-hover:border-primary/60 transition-colors" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-primary/30 group-hover:border-primary/60 transition-colors" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-primary/30 group-hover:border-primary/60 transition-colors" />
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-primary/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-[0_0_40px_rgba(255,107,53,0.5)] transition-all duration-500">
                  <stat.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                
                {/* Counter */}
                <Counter value={stat.value} suffix={stat.suffix} />
                
                {/* Label */}
                <p className="text-muted-foreground mt-3 text-lg">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
