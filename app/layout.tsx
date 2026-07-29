import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),

  title: {
    default: "Corporate Staffing & Facility Management",
    template: "%s | Corporate Staffing & Facility Management",
  },

  description:
    "Leading manpower, recruitment, staffing, payroll, security and facility management company providing workforce solutions across India.",
icons: {
  icon: [
    { url: "/logo.png", type: "image/png", sizes: "512x512" },
  ],
  apple: "/logo.png",
},


  keywords: [
    "manpower services",
    "staffing company",
    "recruitment agency",
    "facility management",
    "security services",
    "contract staffing",
    "payroll outsourcing",
    "housekeeping services",
    "HR outsourcing",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Corporate Staffing & Facility Management",
    description:
      "Professional manpower, recruitment, staffing and facility management services.",
    url: "https://yourdomain.com",
    siteName: "Corporate Staffing",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Corporate Staffing & Facility Management",
    description:
      "Professional manpower, recruitment, staffing and facility management services.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <main className="flex-1">
          <Providers>

            {children}

          </Providers>
        </main>
      </body>
    </html>
  );
}