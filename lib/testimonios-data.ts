export interface Testimonio {
  id: number
  nombre: string
  videoUrl: string
}

export interface CreadorData {
  username: string
  comunidad: string
  creador: string
  descripcion: string
  testimonios: Testimonio[]
}

export const creadoresData: CreadorData[] = [
  {
    username: "mariagarcia",
    comunidad: "Tribu Exclusiva de Encuentro",
    creador: "María García",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      {
        id: 1,
        nombre: "Ana Martínez",
        videoUrl: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      },
      {
        id: 2,
        nombre: "Carlos López",
        videoUrl: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      },
      {
        id: 3,
        nombre: "Lucía Fernández",
        videoUrl: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      },
      {
        id: 4,
        nombre: "Diego Rodríguez",
        videoUrl: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      },
      {
        id: 5,
        nombre: "Valentina Sánchez",
        videoUrl: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      },
    ],
  },
  {
    username: "juanperez",
    comunidad: "Comunidad Fitness Pro",
    creador: "Juan Pérez",
    descripcion: "Transformaciones reales de mis alumnos",
    testimonios: [
      {
        id: 1,
        nombre: "Roberto Silva",
        videoUrl: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      },
      {
        id: 2,
        nombre: "Camila Torres",
        videoUrl: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      },
      {
        id: 3,
        nombre: "Martín Gómez",
        videoUrl: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      },
    ],
  },
]

export function getCreadorByUsername(username: string): CreadorData | undefined {
  return creadoresData.find((c) => c.username === username)
}
