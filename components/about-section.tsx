"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, Leaf, Sparkles, Clock } from "lucide-react"

const features = [
  {
    icon: Heart,
    title: "Hecho con amor",
    description: "Cada punto tejido con dedicación y pasión por el arte textil",
  },
  {
    icon: Leaf,
    title: "Materiales naturales",
    description: "Hilos de algodón 100% y fibras ecológicas seleccionadas",
  },
  {
    icon: Sparkles,
    title: "Diseños únicos",
    description: "Creaciones originales que no encontrarás en ningún otro lugar",
  },
  {
    icon: Clock,
    title: "Trabajo artesanal",
    description: "Tiempo y dedicación en cada pieza, sin producción masiva",
  },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="nosotros" ref={sectionRef} className="py-24 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">
              Mi Historia
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-6 leading-tight text-balance">
              Transformando hilos en piezas que abrazan tu hogar
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed">
              <p className="text-pretty">
                Todo comenzó en la mesa de mi abuela, donde los hilos de colores cobraban vida entre sus manos expertas. 
                Aprendí que cada punto es una forma de expresar amor.
              </p>
              <p className="text-pretty">
                Hoy, continúo esa tradición creando piezas únicas que llevan calidez y personalidad a cada rincón. 
                Cada repasador, cada posavasos, cuenta una historia de dedicación y cariño.
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-8 pt-8 border-t border-border">
              <div>
                <span className="font-serif text-4xl font-medium text-primary">+500</span>
                <p className="text-sm text-foreground/60 mt-1">Piezas creadas</p>
              </div>
              <div>
                <span className="font-serif text-4xl font-medium text-primary">+200</span>
                <p className="text-sm text-foreground/60 mt-1">Clientes felices</p>
              </div>
              <div>
                <span className="font-serif text-4xl font-medium text-primary">5</span>
                <p className="text-sm text-foreground/60 mt-1">Años de pasión</p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div
            className={`grid grid-cols-2 gap-4 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-6 bg-card rounded-2xl hover:shadow-lg transition-all duration-500 hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-medium text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
