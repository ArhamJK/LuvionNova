"use client"

import { ExternalLink, Folder } from "lucide-react"

const projects = [
  {
    title: "Brand Identity Design",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
  },
  {
    title: "E-commerce Platform",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    title: "Mobile App UI",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
  },
  {
    title: "Corporate Website",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
  },
  {
    title: "Marketing Campaign",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
  },
  {
    title: "SaaS Dashboard",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] animate-glow-pulse" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,107,53,0.4) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,107,53,0.4) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-8 animate-electric-pulse">
            <Folder className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">Our Portfolio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Projects We&apos;ve <span className="cinematic-text">Delivered</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            A showcase of our best work across various industries
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
              
              {/* Scan Line on Hover */}
              <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100">
                <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-scan-line" />
              </div>
              
              {/* Corner Frames */}
              <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-transparent group-hover:border-primary/70 transition-all duration-500" />
              <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-transparent group-hover:border-primary/70 transition-all duration-500" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-transparent group-hover:border-primary/70 transition-all duration-500" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-transparent group-hover:border-primary/70 transition-all duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-sm text-primary mb-2 font-medium tracking-wide">{project.category}</span>
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  {project.title}
                  <ExternalLink className="w-5 h-5 text-primary" />
                </h3>
              </div>
              
              {/* Border Glow */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/50 group-hover:shadow-[0_0_40px_rgba(255,107,53,0.3),_inset_0_0_40px_rgba(255,107,53,0.1)] transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-primary/40 bg-primary/5 backdrop-blur-xl hover:bg-primary/15 hover:border-primary/60 transition-all duration-500 group hover:shadow-[0_0_40px_rgba(255,107,53,0.2)]">
            <span className="text-lg font-medium">View All Projects</span>
            <ExternalLink className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  )
}
