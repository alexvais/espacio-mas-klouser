import type React from "react"
import { getCreadorByUsername } from "@/lib/testimonios-data"
import type { Metadata } from "next"

type Props = {
  params: Promise<{ username: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params
  const creadorData = getCreadorByUsername(username)

  if (!creadorData) {
    return {
      title: "Creador no encontrado | Espacio Klouser",
      description: "Este creador no existe en nuestra plataforma",
    }
  }

  const title = `${creadorData.comunidad} | Espacio Klouser`
  const description = `Descubrí los testimonios reales de ${creadorData.comunidad} con ${creadorData.creador}. Mirá el impacto que está logrando con su comunidad.`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://espacio.mas.klouser.app/${username}`,
      siteName: "Espacio Klouser",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Espacio Klouser",
        },
      ],
      locale: "es_AR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  }
}

export default async function UsernameLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
