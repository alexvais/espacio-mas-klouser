import { CreadorPageClient } from "./client-page"
import { getCreadorByUsername, creadoresData } from "@/lib/testimonios-data"
import { notFound } from "next/navigation"

// Generar rutas estáticas para todos los usernames
export function generateStaticParams() {
  return creadoresData.map((creador) => ({
    username: creador.username,
  }))
}

// Metadata dinámica por creador
export async function generateMetadata({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const creador = getCreadorByUsername(username)

  if (!creador) {
    return { title: "Creador no encontrado" }
  }

  return {
    title: `${creador.comunidad} | @${creador.username}`,
    description: creador.descripcion,
  }
}

export default async function CreadorPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const creadorData = getCreadorByUsername(username)

  // Si no existe el username, mostrar 404
  if (!creadorData) {
    notFound()
  }

  return <CreadorPageClient creadorData={creadorData} username={username} />
}
