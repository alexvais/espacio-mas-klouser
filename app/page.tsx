import Link from "next/link"
import { creadoresData } from "@/lib/testimonios-data"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white">
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/40 to-transparent backdrop-blur-sm">
        <div className="flex items-center justify-center gap-2 py-4 px-6">
          <span className="text-sm text-purple-200">Con 💜 del equipo de</span>
          <img src="/images/klouser-20logo.png" alt="Klouser" className="h-5" />
        </div>
      </div>

      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-24">
        <div className="max-w-sm w-full space-y-8 animate-fadeIn">
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl font-bold leading-tight text-balance">
              Descubre el impacto
              <br />
              de nuestros creadores
            </h1>
            <p className="text-lg text-purple-200 leading-relaxed">
              Testimonios reales de comunidades
              <br />
              que transforman vidas
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {creadoresData.map((creador) => (
              <Link
                key={creador.username}
                href={`/${creador.username}`}
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-800/50 to-indigo-800/50 backdrop-blur-sm p-5 border border-purple-500/20 shadow-lg transition-all hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-500 shadow-lg flex-shrink-0">
                    <span className="text-xl font-bold text-white">{creador.creador.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-lg font-bold text-white truncate mb-0.5">{creador.comunidad}</h2>
                    <p className="text-sm text-purple-200">
                      {creador.creador} · <span className="text-purple-300">@{creador.username}</span>
                    </p>
                    <p className="mt-1.5 text-xs text-purple-300/80">
                      {creador.testimonios.length} testimonios inspiradores
                    </p>
                  </div>
                  <svg
                    className="h-5 w-5 text-purple-300 group-hover:translate-x-1 transition-transform flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </Link>
            ))}
          </div>
        </div>
      </main>

      <footer className="pb-8 text-center">
        <p className="text-sm text-purple-200/70">2025 en comunidad</p>
      </footer>
    </div>
  )
}
