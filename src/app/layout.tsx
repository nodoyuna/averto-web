import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://averto.solutions/#organization",
      name: "Averto",
      url: "https://averto.solutions",
      logo: "https://averto.solutions/logo-averto.png",
      description:
        "Sistema operativo para originación y administración de crédito. Digitaliza onboarding, aprobación, firma y gestión de cartera.",
      contactPoint: {
        "@type": "ContactPoint",
        email: "hola@averto.solutions",
        contactType: "sales",
        availableLanguage: ["Spanish"],
      },
      sameAs: ["https://jaak.ai"],
    },
    {
      "@type": "WebSite",
      "@id": "https://averto.solutions/#website",
      url: "https://averto.solutions",
      name: "Averto",
      publisher: { "@id": "https://averto.solutions/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://averto.solutions/#product",
      name: "Averto",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Plataforma de originación y administración de crédito para SOFOM, SOFIPO, arrendadoras y financieras.",
      provider: { "@id": "https://averto.solutions/#organization" },
      featureList: [
        "Onboarding y solicitudes digitales",
        "Expediente y auditoría",
        "Aprobación y políticas de riesgo",
        "Core de crédito",
        "Pagos y conciliación",
        "Contratos y firma electrónica",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://averto.solutions/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Cuánto tardan en implementar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Depende del alcance, pero el MVP típico se configura en semanas.",
          },
        },
        {
          "@type": "Question",
          name: "¿Incluye KYC y firma?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí, vía integración con JAAK. Se guarda evidencia y trazabilidad.",
          },
        },
        {
          "@type": "Question",
          name: "¿Es multi-empresa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí. Cada institución opera aislada con su configuración y datos.",
          },
        },
      ],
    },
  ],
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://averto.solutions"),
  title: {
    default: "Averto | Lending Operations Platform",
    template: "%s | Averto",
  },
  description:
    "Originación, aprobación, firma y administración de crédito con auditoría completa. Implementación en semanas.",
  keywords: [
    "lending operations",
    "originación de crédito",
    "administración de cartera",
    "SOFOM",
    "SOFIPO",
    "arrendadora",
    "factoraje",
    "KYC México",
    "firma electrónica",
    "workflow de aprobación",
    "expediente digital",
  ],
  authors: [{ name: "Averto" }],
  creator: "Averto",
  publisher: "Averto",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://averto.solutions",
    siteName: "Averto",
    title: "Averto | Lending Operations Platform",
    description:
      "Originación, aprobación, firma y administración de crédito con auditoría completa. Implementación en semanas.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Averto - Lending Operations Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Averto | Lending Operations Platform",
    description:
      "Originación, aprobación, firma y administración de crédito con auditoría completa.",
    images: ["/og-image.svg"],
  },
  alternates: {
    canonical: "https://averto.solutions",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/logo-icon.svg",
  },
  manifest: "/manifest.json",
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
