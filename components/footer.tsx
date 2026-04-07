"use client"

import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Github } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-primary/20 noise-overlay">
      {/* Deep Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[200px] animate-glow-pulse" />
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-orange-500/5 rounded-full blur-[100px]" />

      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="#home" className="inline-block mb-6 group">
              <div className="relative h-14 w-auto">
                <Image
                  src="/images/logo.png"
                  alt="Luvion Nova Creative Agency"
                  width={200}
                  height={56}
                  className="h-full w-auto object-contain invert brightness-100 drop-shadow-[0_0_15px_rgba(255,107,53,0.5)] group-hover:drop-shadow-[0_0_30px_rgba(255,107,53,0.8)] transition-all duration-500"
                />
              </div>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-8">
              A creative agency specializing in graphic design and modern web development. 
              Transforming ideas into digital realities.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 rounded-xl bg-card/30 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(255,107,53,0.2)] transition-all duration-500"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full shadow-[0_0_10px_rgba(255,107,53,0.5)]" />
              Quick Links
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary hover:pl-2 transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full shadow-[0_0_10px_rgba(255,107,53,0.5)]" />
              Services
            </h4>
            <ul className="space-y-4">
              {["Graphic Design", "Web Development", "Brand Identity", "UI/UX Design"].map((service, i) => (
                <li key={i}>
                  <span className="text-muted-foreground hover:text-primary transition-colors cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full shadow-[0_0_10px_rgba(255,107,53,0.5)]" />
              Contact
            </h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <a href="mailto:luvionnova@gmail.com" className="text-muted-foreground hover:text-primary transition-colors pt-2">
                  luvionnova@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <a href="tel:+447490351267" className="text-muted-foreground hover:text-primary transition-colors pt-2">
                  +44 7490 351267
                </a>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="text-muted-foreground pt-2">United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-10 border-t border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Luvion Nova. All rights reserved.
          </p>
          <div className="flex gap-8 text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
