"use client"

import { TestimonialCard } from "./testimonial-card"

interface Testimonio {
  id: number
  nombre: string
  videoUrl: string
}

interface TestimonialsGridProps {
  testimonios: Testimonio[]
  comunidad: string
}

export function TestimonialsGrid({ testimonios, comunidad }: TestimonialsGridProps) {
  return (
    <>
      {testimonios.map((testimonio, index) => (
        <section
          key={testimonio.id}
          className="min-h-screen snap-start flex flex-col items-center justify-center py-16"
        >
          <div className="max-w-md w-full animate-fadeIn">
            <TestimonialCard nombre={testimonio.nombre} videoUrl={testimonio.videoUrl} comunidad={comunidad} />

            {/* Preview hint - shows there's more content below */}
            {index < testimonios.length - 1 && (
              <div className="mt-8 text-center opacity-50">
                <svg
                  className="w-6 h-6 mx-auto text-purple-300 animate-bounce"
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
            )}
          </div>
        </section>
      ))}
    </>
  )
}
