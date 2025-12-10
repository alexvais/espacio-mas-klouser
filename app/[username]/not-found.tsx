import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-klouser-cream px-4">
      <img src="/images/flower-icon.png" alt="Klouser" className="h-16 w-16 opacity-50" />
      <h1 className="mt-6 text-2xl font-bold text-klouser-dark">Creador no encontrado</h1>
      <p className="mt-2 text-klouser-dark/70">Este username no existe</p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-klouser-dark px-6 py-3 text-sm font-medium text-klouser-cream transition-transform hover:scale-105 active:scale-95"
      >
        Ver todos los creadores
      </Link>
    </div>
  )
}
