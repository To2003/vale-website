"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY
        const rate = scrolled * 0.3
        heroRef.current.style.transform = `translateY(${rate}px)`
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div ref={heroRef} className="absolute inset-0 z-0">
        <Image
          src="/images/hero-crochet.jpg"
          alt="Productos artesanales tejidos a mano"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-24 pb-16 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Animated Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/80 backdrop-blur-sm rounded-full mb-8 animate-fade-in-up">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium text-foreground/80">Hecho a mano con amor</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium text-foreground leading-tight mb-6 animate-fade-in-up animation-delay-100">
            <span className="block text-balance">Arte textil para</span>
            <span className="block text-primary italic">tu hogar</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up animation-delay-200 text-pretty">
            Cada pieza cuenta una historia. Tejidos artesanales que transforman lo cotidiano en momentos especiales.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
            <a
              href="#productos"
              className="group px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 flex items-center gap-2"
            >
              Ver Productos
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
            </a>
            <a
              href="#nosotros"
              className="px-8 py-4 bg-transparent border-2 border-foreground/20 text-foreground rounded-full font-medium hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-300"
            >
              Conocé mi historia
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-foreground/50 rounded-full animate-scroll-down" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border border-primary/20 rounded-full animate-float" />
      <div className="absolute bottom-1/4 right-10 w-32 h-32 border border-accent/20 rounded-full animate-float animation-delay-500" />
    </section>
  )
}
