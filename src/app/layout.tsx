import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle =
  "Sumon Banerjee | Computer Science, Data Science & AI/ML Portfolio";
const siteDescription =
  "Personal portfolio of Sumon Banerjee, Computer Science undergraduate specializing in Data Science at SRM Institute of Science and Technology. Explore AI/ML projects, academic research, software internship experience, and technical skills.";

export const viewport: Viewport = {
  themeColor: "#040711",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | Sumon Banerjee",
  },
  description: siteDescription,
  keywords: [
    "Sumon Banerjee",
    "Data Science Portfolio",
    "AI Machine Learning Portfolio",
    "Computer Science Undergraduate",
    "SRM Institute of Science and Technology",
    "ChickTech AI",
    "Larsen & Toubro Software Intern",
    "Next.js Developer",
    "Python",
    "RAG",
  ],
  authors: [{ name: "Sumon Banerjee" }],
  creator: "Sumon Banerjee",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    siteName: "Sumon Banerjee Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#040711] text-slate-100 flex flex-col selection:bg-blue-500/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
