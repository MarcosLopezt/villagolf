import { WheelchairIcon, StarIcon } from "./icons";
import { SITE, NAV_LINKS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-gold/40 bg-forest-dark px-6 py-14 text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-ivory">{SITE.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-ivory/70">
              {SITE.address}
            </p>
            <p className="mt-1 text-sm text-ivory/70">
              Abierto hasta las {SITE.hoursClose} hs.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">
              Secciones
            </p>
            <nav className="mt-3 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-ivory/70 transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">
              Seguinos
            </p>
            <div className="mt-3 flex gap-4 text-sm text-ivory/70">
              <span className="cursor-default">Instagram</span>
              <span className="cursor-default">Facebook</span>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-ivory/80">
              <div className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4 text-gold" />
                ))}
              </div>
              <span>
                {SITE.rating}★ en Google · {SITE.reviewCount} reseñas
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-ivory/70">
              <WheelchairIcon className="h-6 w-6 text-gold" />
              <span>Acceso y estacionamiento accesibles</span>
            </div>
          </div>
        </div>

        <div className="gold-divider opacity-60">
          <span />
        </div>

        <p className="text-center text-xs text-ivory/50">
          © {new Date().getFullYear()} {SITE.name}. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
