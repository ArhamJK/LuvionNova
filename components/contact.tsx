"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-28 md:py-40 relative overflow-hidden noise-overlay">
      {/* Deep Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      {/* Dramatic Glows */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] animate-glow-pulse" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Accent Lines */}
      <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-xl mb-8 animate-electric-pulse">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80 font-medium">Contact Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Let&apos;s Start a <span className="cinematic-text">Project</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Ready to bring your ideas to life? Get in touch with us today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h3 className="text-3xl font-bold mb-5">Get in Touch</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Have a project in mind? We&apos;d love to hear about it. Send us a message 
                and we&apos;ll get back to you as soon as possible.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Mail, title: "Email", content: "luvionnova@gmail.com", href: "mailto:luvionnova@gmail.com" },
                { icon: Phone, title: "Phone", content: "+44 7490 351267", href: "tel:+447490351267" },
                { icon: MapPin, title: "Location", content: "United Kingdom", href: null },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 group p-5 rounded-xl bg-card/30 backdrop-blur-sm border border-border/30 hover:border-primary/40 hover:bg-primary/5 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,107,53,0.1)]">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:shadow-[0_0_40px_rgba(255,107,53,0.5)] transition-all duration-500">
                    <item.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                    {item.href ? (
                      <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative bg-card/30 backdrop-blur-2xl rounded-3xl border border-border/40 p-10 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_60px_rgba(255,107,53,0.1)]">
            {/* Corner Accents */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/30" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary/30" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary/30" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/30" />

            {/* Form Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] opacity-50" />

            <form onSubmit={handleSubmit} className="space-y-7 relative z-10">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-3">
                  Your Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-secondary/30 border-border/50 focus:border-primary/60 h-14 text-lg px-5 placeholder:text-muted-foreground/50"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-3">
                  Your Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-secondary/30 border-border/50 focus:border-primary/60 h-14 text-lg px-5 placeholder:text-muted-foreground/50"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-3">
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full px-5 py-4 bg-secondary/30 border border-border/50 rounded-lg focus:outline-none focus:border-primary/60 resize-none text-foreground text-lg placeholder:text-muted-foreground/50 transition-colors"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 text-lg font-semibold shadow-[0_0_40px_rgba(255,107,53,0.4)] hover:shadow-[0_0_60px_rgba(255,107,53,0.6)] transition-all duration-500 relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center">
                  {isSubmitting ? (
                    "Sending..."
                  ) : isSubmitted ? (
                    "Message Sent!"
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
