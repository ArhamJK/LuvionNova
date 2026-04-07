"use client"

import { ArrowRight, Calendar, BookOpen } from "lucide-react"
import Link from "next/link"

const posts = [
  {
    title: "The Future of Web Design: Trends to Watch in 2026",
    excerpt: "Explore the emerging design trends that are shaping the digital landscape and how they can benefit your brand.",
    date: "April 5, 2026",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop",
    category: "Design",
  },
  {
    title: "Why Performance Matters: Speed as a Competitive Advantage",
    excerpt: "Learn how website performance impacts user experience, conversions, and search engine rankings.",
    date: "April 2, 2026",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    category: "Development",
  },
  {
    title: "Building a Strong Brand Identity from Scratch",
    excerpt: "A comprehensive guide to creating a memorable brand identity that resonates with your target audience.",
    date: "March 28, 2026",
    image: "https://images.unsplash.com/photo-1493421419110-74f4e85ba126?w=600&h=400&fit=crop",
    category: "Branding",
  },
]

export function Blog() {
  return (
    <section className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      {/* Dramatic Glows */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-[200px] animate-glow-pulse" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[150px] animate-glow-pulse" style={{ animationDelay: '1.5s' }} />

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
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">Latest Insights</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            From Our <span className="cinematic-text">Blog</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Stay updated with the latest trends, tips, and insights from our team
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group bg-card/30 backdrop-blur-2xl rounded-2xl border border-border/40 overflow-hidden transition-all duration-700 hover:border-primary/50 hover:shadow-[0_0_60px_rgba(255,107,53,0.2)]"
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                />
                {/* Scan Line on Hover */}
                <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100">
                  <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan-line" />
                </div>
                {/* Corner Frames */}
                <div className="absolute top-3 left-3 w-5 h-5 border-l-2 border-t-2 border-transparent group-hover:border-primary/60 transition-all duration-500" />
                <div className="absolute top-3 right-3 w-5 h-5 border-r-2 border-t-2 border-transparent group-hover:border-primary/60 transition-all duration-500" />
              </div>
              
              {/* Content */}
              <div className="p-8">
                {/* Category & Date */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-primary px-3 py-1.5 bg-primary/10 rounded-full border border-primary/30">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                  {post.title}
                </h3>
                
                {/* Excerpt */}
                <p className="text-muted-foreground mb-5 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                
                {/* Read More */}
                <Link
                  href="#"
                  className="inline-flex items-center font-semibold text-primary hover:text-foreground transition-colors"
                >
                  Read More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
