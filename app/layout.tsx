import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Toaster } from '@/components/ui/sonner'
import { site } from "@/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["500", "600", "700", "800"],
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Muhib | B2B Lead Generation, Data Entry and Skip Tracing",
    template: "%s | Muhib",
  },
  description:
    "Manually verified, CRM-ready lead lists, LinkedIn research, skip tracing and data entry for clients in the USA, UK, Australia, Canada and UAE.",
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Muhib Data Hub",
    title: "Lead lists your sales team can use on day one",
    description:
      "Manually verified lead lists, LinkedIn research, skip tracing and data entry in Excel, CSV or Google Sheets for clients in the USA, UK, Australia, Canada and UAE.",
    images: [
      {
        url: "/images/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Muhib Data Hub – B2B lead generation and data entry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead lists your sales team can use on day one",
      description:
    "B2B lead generation, skip tracing for real estate companies, LinkedIn research and data entry in Excel, CSV or Google Sheets. Based in Bangladesh, serving the USA, UK, Australia, Canada and UAE.",
    images: ["/images/hero-banner.jpg"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1628" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${bricolage.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          </ThemeProvider>
          <Analytics />
        <GoogleAnalytics gaId="G-RE68MF1HV1" />
         <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}