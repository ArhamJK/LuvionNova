"use client"

import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    quote: "Luvion Nova transformed our brand completely. Their attention to detail and creative vision exceeded all our expectations.",
    author: "Sarah Mitchell",
    role: "CEO, TechStart Inc.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    rating: 5,
  },
  {
    quote: "The website they built for us is not only beautiful but incredibly fast. Our conversion rates have improved significantly.",
    author: "James Rodriguez",
    role: "Marketing Director, GrowthLabs",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    rating: 5,
  },
  {
    quote: "Working with Luvion Nova was a seamless experience. They understood our vision and delivered beyond what we imagined.",
    author: "Emily Chen",
    role: "Founder, Artisan Studio",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      {/* Dramatic Glows */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] animate-glow-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,107,53,0.4) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,107,53,0.4) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Accent Lines */}
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-8 animate-electric-pulse">
            <Star className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">Testimonials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            What Our <span className="cinematic-text">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Hear from the businesses we&apos;ve helped succeed
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-card/30 backdrop-blur-2xl rounded-2xl border border-border/40 p-8 transition-all duration-700 hover:border-primary/50 hover:shadow-[0_0_60px_rgba(255,107,53,0.2)]"
            >
              {/* Corner Accents */}
              <div className="absolute top-3 left-3 w-5 h-5 border-l border-t border-primary/30 group-hover:border-primary/60 transition-colors" />
              <div className="absolute top-3 right-3 w-5 h-5 border-r border-t border-primary/30 group-hover:border-primary/60 transition-colors" />
              <div className="absolute bottom-3 left-3 w-5 h-5 border-l border-b border-primary/30 group-hover:border-primary/60 transition-colors" />
              <div className="absolute bottom-3 right-3 w-5 h-5 border-r border-b border-primary/30 group-hover:border-primary/60 transition-colors" />

              {/* Glow Effect */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-primary/20 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Quote Icon */}
              <div className="relative z-10 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-[0_0_30px_rgba(255,107,53,0.5)] transition-all duration-500">
                <Quote className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>

              {/* Rating */}
              <div className="relative z-10 flex gap-1 mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              {/* Quote */}
              <p className="relative z-10 text-foreground/90 mb-8 leading-relaxed text-lg">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              
              {/* Author */}
              <div className="relative z-10 flex items-center gap-4">
                <div className="relative">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/40 group-hover:border-primary/70 transition-colors"
                  />
                  <div className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(255,107,53,0.3)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{testimonial.author}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
