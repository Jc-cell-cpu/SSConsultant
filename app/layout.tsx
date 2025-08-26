import type React from "react";
import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
// import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ErrorBoundary } from "@/components/error-boundary";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const geistMono = Roboto_Mono({
  subsets: ["latin"], // Assuming you have GeistMono font file in public/fonts
  display: "swap",
  variable: "--font-mono",
  weight: "400",
  style: "normal",
});

export const metadata: Metadata = {
  title: "GST & Tax Filing | Professional Tax Consulting Services",
  description:
    "Expert GST filing, income tax returns, and tax advisory services. Trusted by businesses for compliance and tax planning. Get started today!",
  keywords: [
    "GST filing",
    "income tax",
    "tax advisory",
    "compliance",
    "tax planning",
    "business tax",
    "tax consultant",
    "India tax services",
  ],
  authors: [{ name: "GST & Tax Pro" }],
  creator: "GST & Tax Pro",
  publisher: "GST & Tax Pro",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://gsttaxpro.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "GST & Tax Filing | Professional Tax Consulting Services",
    description:
      "Expert GST filing, income tax returns, and tax advisory services. Trusted by businesses for compliance and tax planning.",
    url: "https://gsttaxpro.com",
    siteName: "GST & Tax Pro",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GST & Tax Pro - Professional Tax Services",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GST & Tax Filing | Professional Tax Consulting Services",
    description:
      "Expert GST filing, income tax returns, and tax advisory services. Trusted by businesses for compliance and tax planning.",
    images: ["/og-image.png"],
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
    google: "your-google-verification-code",
  },
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta
          name="theme-color"
          content="#1e40af"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#3b82f6"
          media="(prefers-color-scheme: dark)"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <style>{`
html {
  font-family: ${inter.style.fontFamily};
  --font-sans: ${inter.variable}; /* Fallback for sans-serif */
  --font-mono: ${geistMono.variable}; /* Fallback for monospace */
}
        `}</style>
      </head>
      <body className={`${inter.variable} antialiased`}>
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <SmoothScrollProvider>
              <div className="aurora-bg">
                <Navbar />
                <main>{children}</main>
                <Footer />
              </div>
            </SmoothScrollProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
