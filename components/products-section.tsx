"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Repasadores",
    description: "Tejidos en algodón 100% natural",
    image: "/images/product-repasador.jpg",
    count: "8 diseños",
  },
  {
    id: 2,
    name: "Posavasos",
    description: "Sets de 4 y 6 unidades",
    image: "/images/product-posavasos.jpg",
    count: "12 diseños",
  },
  {
    id: 3,
    name: "Agarraderas",
    description: "Protección con estilo",
    image: "/images/product-agarradera.jpg",
    count: "6 diseños",
  },
  {
    id: 4,
    name: "Canastas",
    description: "Organización artesanal",
    image: "/images/product-canasta.jpg",
    count: "4 tamaños",
  },
]

export function ProductsSection() {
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
    <section id="productos" ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Colección
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-medium text-foreground mb-6 text-balance">
            Nuestros Productos
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-pretty">
            Cada pieza es única, tejida a mano con dedicación y materiales de primera calidad
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group relative overflow-hidden rounded-2xl bg-card transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Hover Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <a
                    href="#contacto"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-primary-foreground text-foreground rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Ver más
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <span className="text-xs font-medium text-primary tracking-wider uppercase">
                  {product.count}
                </span>
                <h3 className="font-serif text-xl font-medium text-foreground mt-1 mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-foreground/60">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-foreground/20 text-foreground rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300 group"
          >
            Ver catálogo completo
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
