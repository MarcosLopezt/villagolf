import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutClub from "@/components/AboutClub";
import Facilities from "@/components/Facilities";
import Restaurant from "@/components/Restaurant";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import AccessibilityInfo from "@/components/AccessibilityInfo";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GolfCourse",
  name: SITE.name,
  description:
    "Club de golf y tenis en Pilar, Buenos Aires, con cancha de golf, tenis, fútbol, club house y restaurante con vista.",
  image: "https://www.villagegolftenis.com.ar/images/hero-golf-course.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.city,
    addressRegion: SITE.province,
    addressCountry: "AR",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE.rating,
    reviewCount: SITE.reviewCount,
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Golf", value: true },
    { "@type": "LocationFeatureSpecification", name: "Tenis", value: true },
    { "@type": "LocationFeatureSpecification", name: "Fútbol", value: true },
    { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
    { "@type": "LocationFeatureSpecification", name: "Club House", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Acceso para sillas de ruedas",
      value: true,
    },
  ],
  paymentAccepted: "Credit Card, Debit Card",
  isAccessibleForFree: false,
  priceRange: "$$",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <AboutClub />
        <Facilities />
        <Restaurant />
        <Gallery />
        <Reviews />
        <AccessibilityInfo />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
