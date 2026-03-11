import type { Metadata } from "next";
import { Montserrat, Merriweather } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://guestserv.com"),
  title: {
    default: "Guest Serv | All-in-One Hospitality Management Platform",
    template: "%s | Guest Serv",
  },
  description:
    "Guest Serv unifies Finance, Operations & CRM in one platform for hotels, resorts, attractions, and tour companies. Streamline your business and deliver exceptional guest experiences.",
  keywords: [
    "hospitality management software",
    "hotel management system",
    "all-in-one hospitality platform",
    "hotel PMS",
    "guest experience platform",
    "hospitality CRM",
    "hotel operations software",
    "resort management",
    "tour company software",
    "hospitality SaaS",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://guestserv.com",
    siteName: "Guest Serv",
    title: "Guest Serv | All-in-One Hospitality Management Platform",
    description:
      "Run your entire hospitality business on one platform. Finance, Operations & CRM unified for hotels, resorts, attractions, and tour companies.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Guest Serv - All-in-One Hospitality Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Serv | All-in-One Hospitality Management Platform",
    description:
      "Run your entire hospitality business on one platform. Finance, Operations & CRM unified.",
  },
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
  alternates: {
    canonical: "https://guestserv.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Guest Serv",
              applicationCategory: "BusinessApplication",
              description:
                "All-in-one hospitality management platform unifying Finance, Operations & CRM for hotels, resorts, attractions, and tour companies.",
              operatingSystem: "Web",
              offers: {
                "@type": "Offer",
                category: "SaaS",
              },
              provider: {
                "@type": "Organization",
                name: "Guest Serv",
                url: "https://guestserv.com",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${merriweather.variable} font-sans antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
