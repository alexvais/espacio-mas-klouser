import { Header } from "@/components/header"
import { TestimonialsGrid } from "@/components/testimonials-grid"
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

  const { comunidad, creador, testimonios } = creadorData

  return (
    <div className="min-h-screen bg-klouser-cream">
      <Header comunidad={comunidad} creador={creador} username={username} />

      <main className="mx-auto max-w-md px-4 py-6">
        <section className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-klouser-dark text-balance">Lo que dice nuestra comunidad</h2>
        </section>

        <TestimonialsGrid testimonios={testimonios} />

        <footer className="mt-10 pb-8 text-center">
          <img src="/images/logo-full.png" alt="Espacio Klouser" className="mx-auto h-10 w-auto opacity-80" />
          <p className="mt-3 text-sm text-klouser-dark/50">2025 en comunidad</p>
        </footer>
      </main>
    </div>
  )
}
