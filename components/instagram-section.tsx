"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Instagram } from "lucide-react"

const instagramPosts = [
  { id: 1, image: "/images/insta-1.jpg", likes: 124 },
  { id: 2, image: "/images/insta-2.jpg", likes: 89 },
  { id: 3, image: "/images/insta-3.jpg", likes: 156 },
  { id: 4, image: "/images/insta-4.jpg", likes: 98 },
  { id: 5, image: "/images/insta-5.jpg", likes: 134 },
  { id: 6, image: "/images/insta-6.jpg", likes: 112 },
]

export function InstagramSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="instagram" ref={sectionRef} className="py-24 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Seguinos
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-4 text-balance">
            Ver es creer
          </h2>
          <p className="text-foreground/60 max-w-lg mx-auto mb-6 text-pretty">
            Seguinos en Instagram para ver las últimas creaciones, promociones y detrás de escena
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            <Instagram className="w-5 h-5" />
            @hilitos.tejidos
          </a>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramPosts.map((post, index) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative aspect-square overflow-hidden rounded-xl transition-all duration-700 ${
                isVisible
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-90"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Image
                src={post.image}
                alt={`Post de Instagram ${post.id}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-primary-foreground flex items-center gap-2">
                  <Instagram className="w-6 h-6" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
