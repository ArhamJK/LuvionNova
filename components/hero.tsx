"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width) * 100
        const y = ((e.clientY - rect.top) / rect.height) * 100
        containerRef.current.style.setProperty("--mouse-x", `${x}%`)
        containerRef.current.style.setProperty("--mouse-y", `${y}%`)
      }
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 noise-overlay"
    >
      {/* Deep Space Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,10,30,1)_0%,_rgba(5,5,10,1)_100%)]" />
      
      {/* Animated Nebula Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[120px] animate-glow-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-orange-500/20 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-red-500/10 rounded-full blur-[150px] animate-glow-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Dramatic Light Beams */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-primary via-primary/60 to-transparent opacity-80" />
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[400px] h-full bg-gradient-to-b from-primary/30 via-primary/10 to-transparent blur-[100px]" />
      
      {/* Side Light Beams */}
      <div className="absolute left-[20%] top-0 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <div className="absolute right-[20%] top-0 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      
      {/* Horizontal Accent Lines */}
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-primary/60 rounded-full animate-particle-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Scan Line Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-scan-line" />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,107,53,0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,107,53,0.3) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      {/* Mouse Follow Glow */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none opacity-30 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,53,0.4) 0%, transparent 70%)',
          left: 'var(--mouse-x, 50%)',
          top: 'var(--mouse-y, 50%)',
          transform: 'translate(-50%, -50%)',
          transition: 'left 0.3s ease-out, top 0.3s ease-out',
        }}
      />

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)]" />

      {/* Bottom Fog */}
      <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-background via-background/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Glowing Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-10 animate-electric-pulse">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(255,107,53,0.8)]" />
          <span className="text-sm text-foreground/80 font-medium tracking-wide">Creative Agency</span>
        </div>

        {/* Main Heading with Cinematic Glow */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
          <span className="block text-balance text-foreground drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            Designing the Future.
          </span>
          <span className="block text-balance cinematic-text mt-2 drop-shadow-[0_0_40px_rgba(255,107,53,0.5)]">
            Building Digital Experiences.
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 text-pretty leading-relaxed">
          Luvion Nova is a creative agency specializing in graphic design and modern web development. 
          We transform ideas into stunning digital realities.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-7 text-lg font-semibold shadow-[0_0_50px_rgba(255,107,53,0.5),_0_0_100px_rgba(255,107,53,0.3)] hover:shadow-[0_0_80px_rgba(255,107,53,0.7),_0_0_150px_rgba(255,107,53,0.4)] transition-all duration-500 group relative overflow-hidden"
          >
            <Link href="#contact">
              <span className="relative z-10 flex items-center">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary/40 bg-primary/5 backdrop-blur-xl hover:bg-primary/15 hover:border-primary/60 px-10 py-7 text-lg font-semibold transition-all duration-500 group hover:shadow-[0_0_40px_rgba(255,107,53,0.2)]"
          >
            <Link href="#projects">
              <Play className="mr-2 w-5 h-5 group-hover:scale-125 transition-transform duration-300" />
              View Projects
            </Link>
          </Button>
        </div>

        {/* Decorative Elements */}
        <div className="mt-20 flex items-center justify-center gap-8 opacity-40">
          <div className="w-20 h-px bg-gradient-to-r from-transparent to-primary" />
          <div className="w-3 h-3 rotate-45 border border-primary/60" />
          <div className="w-32 h-px bg-gradient-to-r from-primary via-primary to-primary/30" />
          <div className="w-3 h-3 rotate-45 border border-primary/60" />
          <div className="w-20 h-px bg-gradient-to-l from-transparent to-primary" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-7 h-12 rounded-full border-2 border-primary/50 flex items-start justify-center p-2 shadow-[0_0_20px_rgba(255,107,53,0.3)]">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(255,107,53,0.8)]" />
        </div>
      </div>
    </section>
  )
}
