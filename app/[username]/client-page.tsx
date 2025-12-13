"use client"

import { Header } from "@/components/header"
import { TestimonialsGrid } from "@/components/testimonials-grid"
import Link from "next/link"
import Image from "next/image"

interface CreadorData {
  comunidad: string
  creador: string
  testimonios: Array<{
    suscriptor: string
    videoUrl: string
  }>
}

export function CreadorPageClient({
  creadorData,
  username,
}: {
  creadorData: CreadorData
  username: string
}) {
  const { comunidad, creador, testimonios } = creadorData

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white">
      <Header comunidad={comunidad} creador={creador} username={username} />

      <section className="h-screen snap-start flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-lg space-y-6 animate-fadeIn">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight text-balance">
              {creador},<br />
              este año apostaste
              <br />
              por tu Comunidad.
            </h1>
            <p className="text-lg text-purple-200 leading-relaxed">
              Y en el camino, cambiaste
              <br />
              la vida de muchas personas.
            </p>
          </div>

          <div className="pt-6 space-y-3">
            <p className="text-lg text-purple-200">Frena un segundo...</p>
            <p className="text-xl font-semibold text-white leading-snug">
              y mirá todo el impacto que
              <br />
              estás logrando con "{comunidad}"
            </p>
          </div>

          <div className="pt-8 animate-bounce">
            <svg
              className="w-6 h-6 mx-auto text-purple-300"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-sm px-4 py-8">
        <TestimonialsGrid testimonios={testimonios} comunidad={comunidad} />

        <section className="h-screen snap-start flex flex-col items-center justify-center px-6 text-center -mx-4">
          <div className="max-w-lg space-y-8 animate-fadeIn">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold leading-tight text-white">Las buenas historias se comparten ✨</h2>
              <p className="text-lg text-purple-200 leading-relaxed">
                Inspirá a otros a recorrer el camino que muchos ya empezaron.
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  if (typeof window !== "undefined" && navigator.share) {
                    navigator.share({
                      title: `Mi impacto con ${comunidad}`,
                      text: "Mirá lo que estamos creando juntos",
                      url: window.location.href,
                    })
                  }
                }}
                className="relative bg-gradient-to-b from-neutral-800 to-black text-white px-12 py-4 rounded-full font-bold text-lg shadow-[0_0_30px_rgba(167,139,250,0.7)] hover:shadow-[0_0_50px_rgba(196,181,253,0.9)] hover:scale-105 transition-all duration-300 animate-float"
              >
                Compartir en redes
              </button>
            </div>
          </div>
        </section>

        <section className="min-h-screen snap-start flex flex-col items-center justify-center px-6 py-12 text-center -mx-4">
          <div className="max-w-sm space-y-8 animate-fadeIn">
            <Image src="/images/logo.png" alt="Espacio Klouser" width={300} height={120} className="mx-auto" />

            <p className="text-lg text-purple-200">Descubrí más comunidades que participaron de Espacio Klouser</p>

            <div className="pt-4">
              <Link
                href="/"
                className="inline-block border-2 border-white/30 text-white px-10 py-4 rounded-full font-semibold text-base hover:bg-white/10 hover:border-white/50 transition-all duration-200"
              >
                Ver todas las comunidades
              </Link>
            </div>
          </div>
        </section>

        <footer className="pb-8 text-center -mx-4">
          <p className="text-sm text-purple-300">2025 en comunidad</p>
        </footer>
      </main>
    </div>
  )
}

export default CreadorPageClient
