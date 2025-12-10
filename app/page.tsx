import Link from "next/link"
import { creadoresData } from "@/lib/testimonios-data"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-klouser-cream">
      <header className="border-b border-klouser-dark/10 bg-klouser-cream/95 backdrop-blur-sm">
        <div className="mx-auto max-w-md px-4 py-6 text-center">
          <img src="/images/logo-full.png" alt="Espacio Klouser" className="mx-auto h-12 w-auto" />
          <p className="mt-2 text-sm text-klouser-dark/70">Testimonios de creadores</p>
        </div>
      </header>

      <main className="mx-auto max-w-md px-4 py-8">
        <h1 className="mb-6 text-center text-xl font-bold text-klouser-dark">Creadores</h1>

        <div className="flex flex-col gap-4">
          {creadoresData.map((creador) => (
            <Link
              key={creador.username}
              href={`/${creador.username}`}
              className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-klouser-pink to-klouser-blue">
                <span className="text-xl font-bold text-white">{creador.creador.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-klouser-dark truncate">{creador.comunidad}</h2>
                <p className="text-sm text-klouser-dark/70">
                  {creador.creador} · <span className="text-klouser-blue">@{creador.username}</span>
                </p>
                <p className="mt-1 text-xs text-klouser-dark/50">{creador.testimonios.length} testimonios</p>
              </div>
              <svg className="h-5 w-5 text-klouser-dark/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </main>

      <footer className="pb-8 text-center">
        <p className="text-sm text-klouser-dark/50">2025 en comunidad</p>
      </footer>
    </div>
  )
}
