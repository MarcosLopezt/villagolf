import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = "https://www.villagegolftenis.com.ar";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name} | Golf, Tenis y Restaurante en ${SITE.city}, Buenos Aires`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Club de golf y tenis en Pilar, Buenos Aires. Cancha de golf, tenis, fútbol, club house y restaurante con vista. Accesible para personas con movilidad reducida. 4.5★ con 364 reseñas en Google.",
  keywords: [
    "club de golf Pilar",
    "cancha de golf Buenos Aires",
    "club de tenis Pilar",
    "restaurante con vista Pilar",
    "club house Pilar",
    "Village Golf & Tenis",
  ],
  authors: [{ name: SITE.name }],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: SITE.name,
    title: `${SITE.name} | Golf, Tenis y Restaurante en ${SITE.city}`,
    description:
      "Golf, tenis, fútbol, club house y restaurante con vista en Pilar, Buenos Aires. 4.5★ con 364 reseñas en Google.",
    images: [
      {
        url: "/images/hero-golf-course.png",
        width: 2048,
        height: 1152,
        alt: "Vista aérea de la cancha de golf de Village Golf & Tenis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Golf, Tenis y Restaurante en ${SITE.city}`,
    description:
      "Golf, tenis, fútbol, club house y restaurante con vista en Pilar, Buenos Aires.",
    images: ["/images/hero-golf-course.png"],
  },
  robots: { index: true, follow: true },
  other: {
    "geo.region": "AR-B",
    "geo.placename": SITE.city,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B3A2D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-ivory font-sans text-forest antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
