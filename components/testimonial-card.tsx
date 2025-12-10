"use client"

interface TestimonialCardProps {
  nombre: string
  videoUrl: string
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

export function TestimonialCard({ nombre, videoUrl }: TestimonialCardProps) {
  const embedUrl = getYouTubeEmbedUrl(videoUrl)

  return (
    <div className="w-full bg-klouser-dark rounded-3xl overflow-hidden shadow-xl">
      {/* YouTube Embed - Aspect ratio 9:16 para vertical */}
      <div className="relative aspect-[9/16] w-full">
        <iframe
          src={embedUrl}
          title={`Testimonio de ${nombre}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>

      <div className="px-4 py-4 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-klouser-pink to-klouser-blue flex items-center justify-center">
          <span className="text-white font-bold text-sm">{nombre.charAt(0)}</span>
        </div>
        <div>
          <p className="font-bold text-white">{nombre}</p>
          <p className="text-sm text-white/60">Suscriptor</p>
        </div>
      </div>
    </div>
  )
}
