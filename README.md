# Village Golf & Tenis

Sitio web del club Village Golf & Tenis (Pilar, Buenos Aires). Next.js 14 (App Router), TypeScript, Tailwind CSS y Framer Motion.

## Desarrollo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm start
```

## Estructura

- `app/` — layout, página principal y metadata/SEO (JSON-LD incluido).
- `components/` — una sección por archivo (Hero, AboutClub, Facilities, Restaurant, Gallery, Reviews, AccessibilityInfo, Contact, Footer, Header) más `icons.tsx` (SVG inline) y `WhatsAppButton`.
- `lib/site.ts` — datos del club (contacto, reseñas, facilities, galería) centralizados.
- `public/images/` — imágenes generadas (hero y restaurante).

## Pendiente / placeholders

- Número de WhatsApp y dirección exacta son placeholders (`lib/site.ts`) — reemplazar con los datos reales del club.
- El formulario de contacto no envía a un backend todavía (solo feedback visual).
