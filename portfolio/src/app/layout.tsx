import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kapil Kawathekar - Senior Software Engineer | Python | AWS | Kubernetes",
  description: "Senior Software Engineer with 4+ years experience in Python, Django, FastAPI, AWS, and Kubernetes. Currently at Dialpad working on observability infrastructure. AWS Certified Solutions Architect and Developer.",
  keywords: "Kapil Kawathekar, Senior Software Engineer, Python Developer, Django, FastAPI, AWS, Kubernetes, Docker, GCP, Backend Engineer, Microservices, API Development, Cloud Architecture, DevOps, Software Engineer, Full Stack Developer, Web Development",
  authors: [{ name: "Kapil Kawathekar" }],
  creator: "Kapil Kawathekar",
  publisher: "Kapil Kawathekar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kapil-kawathekar.vercel.app",
    siteName: "Kapil Kawathekar Portfolio",
    title: "Kapil Kawathekar - Senior Software Engineer",
    description: "Senior Software Engineer specializing in Python, Django, FastAPI, and cloud technologies. AWS certified with expertise in building scalable microservices.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kapil Kawathekar - Senior Software Engineer",
    description: "Senior Software Engineer specializing in Python, Django, FastAPI, and cloud technologies.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
