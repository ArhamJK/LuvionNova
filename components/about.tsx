"use client"

import { Sparkles, Target, Zap, Shield } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[150px] animate-glow-pulse" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Accent Lines */}
      <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl animate-electric-pulse">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-foreground/80 font-medium">About Us</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance leading-tight">
              We Create Digital
              <span className="cinematic-text block mt-1"> Masterpieces</span>
            </h2>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Luvion Nova is a forward-thinking creative agency focused on delivering high-quality visuals 
              and scalable web solutions. We blend creativity with technology to craft experiences that 
              captivate and convert.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              Our team of designers and developers work collaboratively to transform your vision into 
              reality. From stunning graphics to performant websites, we handle every aspect of your 
              digital presence with precision and care.
            </p>

            {/* Key Points */}
            <div className="grid sm:grid-cols-2 gap-5 pt-4">
              {[
                { icon: Target, title: "Pixel Perfect", desc: "Attention to every detail" },
                { icon: Zap, title: "Lightning Fast", desc: "Optimized performance" },
                { icon: Shield, title: "Future Proof", desc: "Scalable solutions" },
                { icon: Sparkles, title: "Award Winning", desc: "Recognized excellence" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group p-4 rounded-xl bg-card/30 backdrop-blur-sm border border-border/30 hover:border-primary/40 hover:bg-primary/5 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,107,53,0.1)]">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(255,107,53,0.5)]">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual - Sci-Fi Holographic Element */}
          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-orange-500/20 rounded-3xl blur-[60px] animate-glow-pulse" />
              
              {/* Main Container */}
              <div className="relative h-full bg-card/40 backdrop-blur-2xl rounded-3xl border border-primary/30 p-10 flex flex-col justify-center items-center overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_60px_rgba(255,107,53,0.2)]">
                
                {/* Holographic Rings */}
                <div className="relative w-56 h-56 md:w-72 md:h-72">
                  {/* Outer Ring */}
                  <div className="absolute inset-0 border-2 border-primary/40 rounded-full animate-ring-rotate shadow-[0_0_30px_rgba(255,107,53,0.3),_inset_0_0_30px_rgba(255,107,53,0.1)]" />
                  
                  {/* Middle Ring */}
                  <div className="absolute inset-6 border border-primary/30 rounded-full animate-ring-rotate-reverse">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rounded-full shadow-[0_0_15px_rgba(255,107,53,0.8)]" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rounded-full shadow-[0_0_15px_rgba(255,107,53,0.8)]" />
                  </div>
                  
                  {/* Inner Ring */}
                  <div className="absolute inset-12 border border-primary/20 rounded-full animate-ring-rotate" style={{ animationDuration: '10s' }}>
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-1.5 h-1.5 bg-orange-400 rounded-full shadow-[0_0_10px_rgba(255,140,66,0.8)]" />
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1.5 h-1.5 bg-orange-400 rounded-full shadow-[0_0_10px_rgba(255,140,66,0.8)]" />
                  </div>
                  
                  {/* Center Core */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-primary via-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-[0_0_60px_rgba(255,107,53,0.6),_0_0_100px_rgba(255,107,53,0.3)] animate-float">
                      <svg viewBox="0 0 40 40" className="w-14 h-14 md:w-18 md:h-18 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
                        <path
                          d="M20 5 L35 35 L20 28 L5 35 Z"
                          fill="white"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Floating Particles around the visual */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-primary/70 rounded-full animate-particle-float"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${20 + Math.random() * 60}%`,
                      animationDelay: `${i * 0.5}s`,
                    }}
                  />
                ))}
                
                {/* Stats */}
                <div className="mt-10 text-center">
                  <p className="text-5xl md:text-6xl font-bold cinematic-text">5+</p>
                  <p className="text-muted-foreground mt-2 text-lg">Years of Excellence</p>
                </div>

                {/* Corner Accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/40" />
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary/40" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary/40" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
