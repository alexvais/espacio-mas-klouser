"use client"

interface TestimonialCardProps {
  nombre: string
  videoUrl: string
  comunidad: string
}

function getYouTubeEmbedUrl(url: string): string {
  // Soporta youtube.com/shorts/, youtube.com/watch?v=, youtu.be/
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/)
  const watchMatch = url.match(/youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/)
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/)

  const videoId = shortsMatch?.[1] || watchMatch?.[1] || shortMatch?.[1]

  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0`
  }
  return url
}

function getGradientForName(name: string) {
  const gradients = [
    "from-purple-500 to-blue-500",
    "from-pink-500 to-purple-500",
    "from-blue-500 to-cyan-500",
    "from-violet-500 to-fuchsia-500",
    "from-indigo-500 to-purple-500",
  ]
  const index = name.charCodeAt(0) % gradients.length
  return gradients[index]
}

export function TestimonialCard({ nombre, videoUrl, comunidad }: TestimonialCardProps) {
  const embedUrl = getYouTubeEmbedUrl(videoUrl)
  const inicial = nombre.charAt(0).toUpperCase()
  const gradientClass = getGradientForName(nombre)

  return (
    <div className="w-full max-w-[400px] mx-auto mb-8">
      {/* Video Container con proporción vertical perfecta */}
      <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: "9/16" }}>
        <iframe
          src={embedUrl}
          title={`Testimonio de ${nombre}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-6 pb-8">
          <div className="text-left">
            <h3 className="text-2xl font-bold text-white leading-tight mb-1">{nombre}</h3>
            <p className="text-base text-gray-300">Miembro fundador de {comunidad} ✨</p>
          </div>
        </div>
      </div>
    </div>
  )
}
