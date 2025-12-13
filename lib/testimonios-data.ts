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
    username: "YogaTierra",
    comunidad: "Club de Profes Yoga Tierra",
    creador: "Bar",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      {
        id: 1,
        nombre: "Ana Elena Quintia",
        videoUrl: "https://youtube.com/shorts/fYZr2W3fSe0?feature=share",
      },
      {
        id: 2,
        nombre: "Ana Paula Herrada",
        videoUrl: "https://youtube.com/shorts/Yo5XLK4olgs?feature=share",
      },
      {
        id: 3,
        nombre: "Natalia Calvo",
        videoUrl: "https://youtube.com/shorts/yC7T1TZnXew?feature=share",
      },
      {
        id: 4,
        nombre: "Paula Fernandez",
        videoUrl: "https://youtube.com/shorts/MbwlM_wFT1Y?feature=share",
      },
      {
        id: 5,
        nombre: "Serena Ablin",
        videoUrl: "https://youtube.com/shorts/KCR51jGE2rQ?feature=share",
      },
      {
        id: 6,
        nombre: "Silvina Peppino",
        videoUrl: "https://youtube.com/shorts/b5NS1ig5SDQ?feature=share",
      },
      {
        id: 7,
        nombre: "Andrea Pautasso",
        videoUrl: "https://youtube.com/shorts/6fxsHM_kGoE?feature=share",
      },
      {
        id: 8,
        nombre: "Claire Cornus",
        videoUrl: "https://youtube.com/shorts/cfQDJ9prL_U?feature=share",
      },
    ],
  },
];


export function getCreadorByUsername(username: string): CreadorData | undefined {
  return creadoresData.find((c) => c.username === username)
}
