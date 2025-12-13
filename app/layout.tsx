import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Testimonios | Espacio Klouser",
  description: "Testimonios reales de nuestra comunidad de creadores",
  generator: "v0.app",
  openGraph: {
    title: "Testimonios | Espacio Klouser",
    description: "Testimonios reales de nuestra comunidad de creadores",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Espacio Klouser - 13/12/25",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Testimonios | Espacio Klouser",
    description: "Testimonios reales de nuestra comunidad de creadores",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
