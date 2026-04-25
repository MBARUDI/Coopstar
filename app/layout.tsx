import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Coopstar Express | Moto Frete e Delivery em São Paulo",
    template: "%s | Coopstar Express",
  },
  description:
    "Coopstar Express — especialistas em moto frete, delivery e entregas na Grande São Paulo há mais de 9 anos. Atendimento 24h, 7 dias por semana. Solicite seu orçamento.",
  keywords: [
    "moto frete",
    "delivery",
    "entregas",
    "São Paulo",
    "courier",
    "motoboy",
    "logística",
    "Coopstar",
  ],
  authors: [{ name: "Coopstar Express" }],
  creator: "Coopstar Express",
  metadataBase: new URL("https://coopstarexpress.com.br"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://coopstarexpress.com.br",
    title: "Coopstar Express | Moto Frete e Delivery em São Paulo",
    description:
      "Entregas rápidas e confiáveis em São Paulo e Grande SP. Moto Frete, Delivery e serviços 24h.",
    siteName: "Coopstar Express",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coopstar Express | Moto Frete e Delivery em São Paulo",
    description: "Entregas rápidas e confiáveis. Atendimento 24h.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  verification: {
    google: "google-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Coopstar Express",
  description:
    "Empresa especializada em moto frete, delivery e serviços de entregas em São Paulo",
  url: "https://coopstarexpress.com.br",
  telephone: "+551150523563",
  email: "coopstar_express@hotmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Juruçê, 898",
    addressLocality: "Moema",
    addressRegion: "SP",
    postalCode: "04080-012",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "-23.5986",
    longitude: "-46.6564",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "$$",
  areaServed: ["São Paulo", "Grande São Paulo"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-surface text-neutral-900 antialiased">{children}</body>
    </html>
  );
}
