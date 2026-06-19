import { Helmet } from "react-helmet-async";
import { useEffect } from "react";

interface SeoProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  keywords?: string[];
}

const BASE_URL = import.meta.env.VITE_BASE_URL;

export default function SeoHead({
  title = "Simple Kalkulator HPP | Hitung HPP & Harga Jual Produk dengan Tepat",
  description = "Hitung HPP produk UMKM dengan akurat. Gratis, tanpa registrasi, langsung dapat hasil. Cocok untuk kuliner, garmen, kerajinan, dan manufaktur ringan.",
  canonical = `${BASE_URL}/`,
  ogImage = `${BASE_URL}/og.png`,
  keywords = [
    "kalkulator hpp",
    "hitung hpp umkm",
    "cara menghitung hpp",
    "harga jual produk",
    "kalkulator harga jual",
    "hpp kuliner",
    "hpp garmen",
    "tools umkm gratis",
    "biaya produksi",
    "markup harga jual",
  ],
}: SeoProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Kalkulator HPP UMKM",
    description: description,
    url: canonical,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
    author: {
      "@type": "Organization",
      name: "Kalkulator HPP UMKM",
      url: BASE_URL,
    },
  };

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <Helmet>
      <link rel="canonical" href={canonical} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="Kalkulator HPP UMKM" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="id_ID" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Icons */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

      {/* JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
