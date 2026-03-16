"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Los repasadores son hermosos y de una calidad increíble. Se nota el amor en cada detalle.",
    author: "María González",
    location: "Buenos Aires",
  },
  {
    quote: "Compré los posavasos como regalo y quedaron encantados. Ahora los uso yo también en mi casa.",
    author: "Carolina Pérez",
    location: "Córdoba",
  },
  {
    quote: "Productos únicos que le dan un toque especial a mi cocina. Los recomiendo totalmente.",
    author: "Luciana Martínez",
    location: "Rosario",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextTestimonial = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 500)
    return () => clearTimeout(timer)
  }, [currentIndex])

  useEffect(() => {
    const autoSlide = setInterval(nextTestimonial, 6000)
    return () => clearInterval(autoSlide)
  }, [])

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Label */}
          <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Testimonios
          </span>

          {/* Quote Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Quote className="w-8 h-8 text-primary" />
            </div>
          </div>

          {/* Testimonial */}
          <div className="relative min-h-[200px]">
            <blockquote
              className={`transition-all duration-500 ${
                isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
              }`}
            >
              <p className="font-serif text-2xl md:text-4xl text-foreground leading-relaxed mb-8 text-balance">
                &ldquo;{testimonials[currentIndex].quote}&rdquo;
              </p>
              <footer>
                <cite className="not-italic">
                  <span className="font-medium text-foreground">
                    {testimonials[currentIndex].author}
                  </span>
                  <span className="text-foreground/50 mx-2">—</span>
                  <span className="text-foreground/60">
                    {testimonials[currentIndex].location}
                  </span>
                </cite>
              </footer>
            </blockquote>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="Testimonio anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating) {
                      setIsAnimating(true)
                      setCurrentIndex(index)
                    }
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary w-8"
                      : "bg-border hover:bg-foreground/30"
                  }`}
                  aria-label={`Ir al testimonio ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="Siguiente testimonio"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
