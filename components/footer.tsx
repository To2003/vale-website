import Link from "next/link"
import { Instagram, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <h2 className="font-serif text-3xl font-medium mb-4">Hilitos</h2>
            </Link>
            <p className="text-primary-foreground/70 leading-relaxed mb-6 text-pretty">
              Tejidos artesanales que transforman tu hogar en un espacio único y acogedor.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              <Instagram className="w-5 h-5" />
              @hilitos.tejidos
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-medium text-lg mb-4">Navegación</h3>
            <nav className="flex flex-col gap-3">
              {["Inicio", "Productos", "Nosotros", "Instagram", "Contacto"].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-medium text-lg mb-4">Newsletter</h3>
            <p className="text-primary-foreground/70 mb-4">
              Recibí novedades, promociones y consejos de decoración.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground/40 transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Suscribir
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Hilitos. Todos los derechos reservados.
          </p>
          <p className="text-primary-foreground/60 text-sm flex items-center gap-1">
            Hecho con <Heart className="w-4 h-4 text-accent fill-accent" /> en Argentina
          </p>
        </div>
      </div>
    </footer>
  )
}
