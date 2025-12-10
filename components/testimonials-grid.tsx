"use client"

import { TestimonialCard } from "./testimonial-card"

interface Testimonio {
  id: number
  nombre: string
  videoUrl: string
}

interface TestimonialsGridProps {
  testimonios: Testimonio[]
}

export function TestimonialsGrid({ testimonios }: TestimonialsGridProps) {
  return (
    <div className="flex flex-col gap-6">
      {testimonios.map((testimonio) => (
        <TestimonialCard key={testimonio.id} nombre={testimonio.nombre} videoUrl={testimonio.videoUrl} />
      ))}
    </div>
  )
}
