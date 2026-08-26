import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollbar from "@/components/ui/SmoothScrollProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://daniel-kebede.vercel.app"),
  title: {
    default: "Daniel Kebede | Software Engineer",
    template: "%s | Daniel Kebede",
  },
  description:
    "Daniel Kebede is a Software Engineering student at AASTU (Addis Ababa) building systems that think, scale, and endure.",
  keywords: [
    "Daniel Kebede",
    "Daniel Kebede Software Engineer",
    "Daniel Kebede AASTU",
    "Daniel Kebede Ethiopia",
    "Software Engineer Addis Ababa",
    "Barabbas7",
    "Barabbas218",
    "Full Stack Developer Ethiopia",
    "Next.js Developer Ethiopia",
    "Flutter Developer",
  ],
  authors: [{ name: "Daniel Kebede", url: "https://github.com/Barabbas7" }],
  creator: "Daniel Kebede",
  publisher: "Daniel Kebede",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Daniel Kebede | Software Engineer",
    description:
      "5th year software engineering student at AASTU. Building systems that think, scale, and endure.",
    url: "https://daniel-kebede.vercel.app",
    siteName: "Daniel Kebede",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Kebede | Software Engineer",
    description: "5th year software engineering student at AASTU.",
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
  verification: {
    google: "AJk-SvjK0945Am7zlAJBtNlWpQ2I2UjOIOxr0DWLNOc",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Daniel Kebede",
  alternateName: "Barabbas",
  url: "https://daniel-kebede.vercel.app",
  jobTitle: "Software Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Addis Ababa",
    addressCountry: "Ethiopia",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Addis Ababa Science and Technology University (AASTU)",
  },
  sameAs: [
    "https://github.com/Barabbas7",
    "https://www.linkedin.com/in/barabbas218",
    "https://t.me/Barabbas218",
  ],
  knowsAbout: [
    "Software Engineering",
    "TypeScript",
    "Next.js",
    "Python",
    "FastAPI",
    "Flutter",
    "PostgreSQL",
    "System Design",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScrollbar>{children}</SmoothScrollbar>
      </body>
    </html>
  );
}
