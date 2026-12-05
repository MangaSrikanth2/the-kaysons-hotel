import type { Metadata } from "next";
import { HOTEL_INFO } from "@/data/hotel";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Kaysons Hotel | Boutique Hospitality in Shamshabad, Hyderabad",
  description:
    "The Kaysons Hotel (Kaysons Premium Boutique Hotel) in Madhura Nagar, Shamshabad, Hyderabad — minutes from Rajiv Gandhi International Airport. Explore Standard, Executive, and Deluxe rooms and submit a direct reservation request.",
  keywords: [
    "The Kaysons Hotel",
    "Kaysons Premium Boutique Hotel",
    "Shamshabad hotel",
    "Hyderabad airport hotel",
    "Madhura Nagar hotel",
    "Rajiv Gandhi International Airport hotel",
  ],
  icons: {
    icon: "/images/kaysons-logo.png",
    apple: "/images/kaysons-logo.png",
  },
  openGraph: {
    title: "The Kaysons Hotel | Shamshabad, Hyderabad",
    description:
      "Refined boutique hospitality minutes from Rajiv Gandhi International Airport (HYD). Standard, Executive & Deluxe rooms with 24-hour front desk and on-site dining.",
    type: "website",
    locale: "en_IN",
    images: ["/images/hero-hotel.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_INFO.name,
    alternateName: HOTEL_INFO.alternateName,
    description:
      "Boutique hotel located in Madhura Nagar, Shamshabad, Hyderabad, approximately 3 to 5 km from Rajiv Gandhi International Airport.",
    telephone: HOTEL_INFO.contact.directoryPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${HOTEL_INFO.address.line1}, ${HOTEL_INFO.address.line2}`,
      addressLocality: HOTEL_INFO.address.city,
      addressRegion: HOTEL_INFO.address.state,
      postalCode: HOTEL_INFO.address.postalCode,
      addressCountry: "IN",
    },
    checkinTime: "12:00",
    checkoutTime: "12:00",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "On-Site Restaurant", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "24-Hour Front Desk", value: true },
      { "@type": "LocationFeatureSpecification", name: "Airport Shuttle (On Request)", value: true },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/kaysons-logo.png" />
        <link rel="preload" as="image" href="/images/hero-hotel.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-ivory text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
