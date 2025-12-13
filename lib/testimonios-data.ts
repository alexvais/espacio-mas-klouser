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
      { id: 1, nombre: "Ana Elena Quintia", videoUrl: "https://youtube.com/shorts/fYZr2W3fSe0?feature=share" },
      { id: 2, nombre: "Ana Paula Herrada", videoUrl: "https://youtube.com/shorts/Yo5XLK4olgs?feature=share" },
      { id: 3, nombre: "Natalia Calvo", videoUrl: "https://youtube.com/shorts/yC7T1TZnXew?feature=share" },
      { id: 4, nombre: "Paula Fernandez", videoUrl: "https://youtube.com/shorts/MbwlM_wFT1Y?feature=share" },
      { id: 5, nombre: "Serena Ablin", videoUrl: "https://youtube.com/shorts/KCR51jGE2rQ?feature=share" },
      { id: 6, nombre: "Silvina Peppino", videoUrl: "https://youtube.com/shorts/b5NS1ig5SDQ?feature=share" },
      { id: 7, nombre: "Andrea Pautasso", videoUrl: "https://youtube.com/shorts/6fxsHM_kGoE?feature=share" },
      { id: 8, nombre: "Claire Cornus", videoUrl: "https://youtube.com/shorts/cfQDJ9prL_U?feature=share" },
    ],
  },
  {
    username: "GiulianaRissetto",
    comunidad: "Club Emprender Tu Espacio",
    creador: "Giuli y Pablo",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Paula Gonzalez", videoUrl: "https://youtube.com/shorts/BlnNsENNXDk?feature=share" },
      { id: 2, nombre: "Carolina Espinola", videoUrl: "https://youtube.com/shorts/UUsaPJQiNsE?feature=share" },
      { id: 3, nombre: "Sofia Tarrico", videoUrl: "https://youtube.com/shorts/ZpgNqxlK-oM?feature=share" },
    ],
  },
  {
    username: "Stellitasaenz",
    comunidad: "Club de Quilling",
    creador: "Stellita",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Anahi Piñeiro", videoUrl: "https://youtube.com/shorts/ogqtY5cj7TM?feature=share" },
      { id: 2, nombre: "Maria Teresa Gomez", videoUrl: "https://youtube.com/shorts/hVrz-Te0dA0?feature=share" },
      { id: 3, nombre: "Patricia Yanani", videoUrl: "https://youtube.com/shorts/hV2eRK9LYzU?feature=share" },
      { id: 4, nombre: "Silvina Marcela Zarlenga", videoUrl: "https://youtube.com/shorts/inssw4llbW0?feature=share" },
      { id: 5, nombre: "Marcela Szub", videoUrl: "https://youtube.com/shorts/SPA6UVQmg34?feature=share" },
      { id: 6, nombre: "Nancy Marcela Novoa", videoUrl: "https://youtube.com/shorts/bQ23DuXW3k4?feature=share" },
    ],
  },
  {
    username: "ariasuriburu",
    comunidad: "Gabriela Arias Uriburu",
    creador: "Gabi y Pau",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Monica Ocampo", videoUrl: "https://youtu.be/blJDAXncVOA" },
      { id: 2, nombre: "Andrea Pastore", videoUrl: "https://youtube.com/shorts/md0z1hZwCUA?feature=share" },
      { id: 3, nombre: "Fabiana Bravo", videoUrl: "https://youtube.com/shorts/kaYpvC0E4aA?feature=share" },
      { id: 4, nombre: "Rossana Olsson", videoUrl: "https://youtube.com/shorts/lgNkTZUnMB4?feature=share" },
    ],
  },
  {
    username: "veronica.desanmartin",
    comunidad: "Alquimia Tiroides",
    creador: "Vero",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Karina Sanchez", videoUrl: "https://youtube.com/shorts/vHW4F9PNfEQ?feature=share" },
      { id: 2, nombre: "Liliana Bongi", videoUrl: "https://youtube.com/shorts/VRT6lKCe25Q?feature=share" },
      { id: 3, nombre: "Lydia Gonzalez", videoUrl: "https://youtube.com/shorts/gLcVXvjoK_o?feature=share" },
    ],
  },
  {
    username: "UnHiloyunaEstrella",
    comunidad: "Un Hilo y una Estrella",
    creador: "Andre",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Monica Heil", videoUrl: "https://youtube.com/shorts/fvwL-QdDLBU?feature=share" },
      { id: 2, nombre: "Magda Cordoba", videoUrl: "https://youtube.com/shorts/1kcH_DiIsto?feature=share" },
      { id: 3, nombre: "Paola Rompato", videoUrl: "https://youtube.com/shorts/dafKtzcEzwc?feature=share" },
    ],
  },
  {
    username: "CarolinaRoisinblit",
    comunidad: "10 minutos para tu voz",
    creador: "Caro",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Belen Gomez Nebozuk", videoUrl: "https://youtube.com/shorts/F0TjfH92lHs?feature=share" },
      { id: 2, nombre: "Schall", videoUrl: "https://youtube.com/shorts/ZzyeyUwgfTE?feature=share" },
    ],
  },
  {
    username: "Amocoserclases",
    comunidad: "Costura Organizada AmoCoser",
    creador: "Vero",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Lorena Gonzalez", videoUrl: "https://youtube.com/shorts/y57mxdasXWk?feature=share" },
      { id: 2, nombre: "Gabriela Gilardi", videoUrl: "https://youtube.com/shorts/yJ_D8AYE1bg?feature=share" },
      { id: 3, nombre: "Gabriela Asselborn", videoUrl: "https://youtube.com/shorts/mDCxml1pwK8?feature=share" },
    ],
  },
  {
    username: "yamilaespiritual",
    comunidad: "Despertar Espiritual",
    creador: "Yami",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Susana Caetano", videoUrl: "https://youtu.be/uhylp0Pdr0A" },
      { id: 2, nombre: "Monica Casalnovo", videoUrl: "https://youtube.com/shorts/iATOHvI92M4?feature=share" },
      { id: 3, nombre: "Virginia Ferreyra", videoUrl: "https://youtube.com/shorts/xq_-h575j54?feature=share" },
    ],
  },
  {
    username: "YamilaRuth",
    comunidad: "Mundo Creativo y Emprendedor",
    creador: "Yami",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Mayra Martinez", videoUrl: "https://youtu.be/Uw82FZkE1Gs" },
      { id: 2, nombre: "Cecilia Centurion", videoUrl: "https://youtube.com/shorts/ywCGjaBQSfc?feature=share" },
      { id: 3, nombre: "Blanca Benitez", videoUrl: "https://youtube.com/shorts/-5_YWyu8ejY?feature=share" },
      { id: 4, nombre: "Gilda Carolina Portillo", videoUrl: "https://youtube.com/shorts/eJkNhpzgCpk?feature=share" },
    ],
  },
  {
    username: "Orbitales",
    comunidad: "Estamos en órbita",
    creador: "Guada y Coqui",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Trinidad Almonaci", videoUrl: "https://youtube.com/shorts/20ZFGGd5hQQ?feature=share" },
      { id: 2, nombre: "Clara Cruz", videoUrl: "https://youtube.com/shorts/YgVeFLHWkAU?feature=share" },
      { id: 3, nombre: "Sofia Fuglini", videoUrl: "https://youtube.com/shorts/Vs3vKt36GTM?feature=share" },
      { id: 4, nombre: "Virginia Argolo", videoUrl: "https://youtube.com/shorts/AMHXCfleJPQ?feature=share" },
    ],
  },
  {
    username: "soymarcebauer",
    comunidad: "El Club del Punto",
    creador: "Marce",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Ana Maria Gonzalez", videoUrl: "https://youtube.com/shorts/y4N4zOdJgSk?feature=share" },
    ],
  },
  {
    username: "juanalupepaper",
    comunidad: "Mi Vida Empapelada",
    creador: "Maria Elena",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Melina Scarcello", videoUrl: "https://youtube.com/shorts/8QcVMnHDBBk?feature=share" },
      { id: 2, nombre: "Romina Caviedes", videoUrl: "https://youtube.com/shorts/A8F4pmpFTEo?feature=share" },
      { id: 3, nombre: "Valeria Spies", videoUrl: "https://youtube.com/shorts/cyhKrMppX5U?feature=share" },
      { id: 4, nombre: "Ana Palavecino", videoUrl: "https://youtube.com/shorts/x2r3GjvhwoY?feature=share" },
    ],
  },
  {
    username: "panchitacrochetdeco",
    comunidad: "Tramando Con varitas",
    creador: "Romi",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Marta Villalba", videoUrl: "https://youtube.com/shorts/pLgruBd29vU?feature=share" },
      { id: 2, nombre: "Sandra Fabiana Secchi", videoUrl: "https://youtube.com/shorts/qBuW8TMD-Y0?feature=share" },
    ],
  },
  {
    username: "samsara.handmade",
    comunidad: "Bunker Vip",
    creador: "Sari",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Cristina Gutierrez", videoUrl: "https://youtu.be/y7UURrq1rUI" },
      { id: 2, nombre: "Carla Santucho", videoUrl: "https://youtube.com/shorts/4rfxkiGRO9w?feature=share" },
      { id: 3, nombre: "Miriam Mora", videoUrl: "https://youtube.com/shorts/vIkIY_vhjCE?feature=share" },
      { id: 4, nombre: "Camila Aldavez", videoUrl: "https://youtube.com/shorts/AQO60PLqVcg?feature=share" },
    ],
  },
  {
    username: "Crouchielove",
    comunidad: "Crouchiemania",
    creador: "Tami",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Natalia Diaz", videoUrl: "https://youtube.com/shorts/17tU-whwdLU?feature=share" },
      { id: 2, nombre: "Patricia Lobo", videoUrl: "https://youtube.com/shorts/QzTjYXePTbM?feature=share" },
      { id: 3, nombre: "Jorgelina Vuebich", videoUrl: "https://youtube.com/shorts/RKThgGBS_e4?feature=share" },
      { id: 4, nombre: "Juana Avalos", videoUrl: "https://youtube.com/shorts/S3PqxIRz8H0?feature=share" },
    ],
  },
  {
    username: "strawberrystyle",
    comunidad: "Crafty Art Cub",
    creador: "Gabi",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Romina Cuello", videoUrl: "https://youtube.com/shorts/wJ3-1XmThps?feature=share" },
      { id: 2, nombre: "Florencia Spesso", videoUrl: "https://youtube.com/shorts/t5N5q4dt6sI?feature=share" },
      { id: 3, nombre: "Mayra Andziulis", videoUrl: "https://youtube.com/shorts/LGDcfgasz-M?feature=share" },
      { id: 4, nombre: "Maria Soledad Fernandez", videoUrl: "https://youtube.com/shorts/Ro8bWFQJT40?feature=share" },
      { id: 5, nombre: "Lucina Schiaffarino", videoUrl: "https://youtube.com/shorts/eGftim_dXnQ?feature=share" },
    ],
  },
  {
    username: "adrianafresta",
    comunidad: "La Tribu del Alma",
    creador: "Adriana",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Vilma Frias", videoUrl: "https://youtube.com/shorts/P0SV6Z_Sc8o?feature=share" },
      { id: 2, nombre: "Patricia Micheloud", videoUrl: "https://youtube.com/shorts/GBJZDbh6QCw?feature=share" },
      { id: 3, nombre: "Gabriela Sasmut", videoUrl: "https://youtube.com/shorts/92ckxrfPhRQ?feature=share" },
      { id: 4, nombre: "Florencia Cormio", videoUrl: "https://youtube.com/shorts/uhTzFrqo2yM?feature=share" },
    ],
  },
  {
    username: "Lazonatal",
    comunidad: "Tengo 15 minutos",
    creador: "Aldu e Ile",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Cecilia Piombi", videoUrl: "https://youtube.com/shorts/RNW4Hw2QZK0?feature=share" },
      { id: 2, nombre: "Marianela Krieger", videoUrl: "https://youtube.com/shorts/U5OH-87FUe0?feature=share" },
    ],
  },
  {
    username: "tejiendo_raices",
    comunidad: "Círculo de Bordado",
    creador: "Gabi",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [{ id: 1, nombre: "Monica Subelza", videoUrl: "https://youtube.com/shorts/VYCHWSW9q8c?feature=share" }],
  },
  {
    username: "abogacia_en_digital_academy",
    comunidad: "Comunidad de Marketing Digital Jurídico",
    creador: "Fran",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [{ id: 1, nombre: "Alcira Ramirez", videoUrl: "https://youtube.com/shorts/komXweY0Oks?feature=share" }],
  },
  {
    username: "mariela.goldfarb",
    comunidad: "Academia diseña tu espacio",
    creador: "Marie",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Ivana Ramallo", videoUrl: "https://youtube.com/shorts/ulKu-lTYGLs?feature=share" },
      { id: 2, nombre: "Claudia Muñoz", videoUrl: "https://youtube.com/shorts/Yhn0OlAlHMY?feature=share" },
    ],
  },
  {
    username: "Iluminadamentetarot",
    comunidad: "Tarotistas de la mano",
    creador: "Marisol",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Claudia Corigliano 1", videoUrl: "https://youtube.com/shorts/hQ_ukx0Wbuc?feature=share" },
      { id: 2, nombre: "Claudia Corigliano 2", videoUrl: "https://youtube.com/shorts/ddKCTr-Z87E?feature=share" },
      { id: 3, nombre: "Lorena Castro", videoUrl: "https://youtube.com/shorts/0RCMZVI4xyY?feature=share" },
      { id: 4, nombre: "Veronica Tripodi", videoUrl: "https://youtube.com/shorts/t91kiy3i2AQ?feature=share" },
      { id: 5, nombre: "Elva Luz Bocanegra Inga", videoUrl: "https://youtube.com/shorts/4A-I9GBDPZw?feature=share" },
    ],
  },
  {
    username: "barby_altamirano",
    comunidad: "Club Elegí Moverte",
    creador: "Barby y Agus",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [{ id: 1, nombre: "Monica Patricia Aletti", videoUrl: "https://youtube.com/shorts/BjpAR0B2I2E" }],
  },
  {
    username: "creandoelportal",
    comunidad: "Creando el Portal",
    creador: "Veri y Juli",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Ornella Accossato", videoUrl: "https://youtube.com/shorts/xpAN-zm9tvg?feature=share" },
      { id: 2, nombre: "Jerónimo Aliano", videoUrl: "https://youtube.com/shorts/fs3btZKNV9w?feature=share" },
      { id: 3, nombre: "Leira Canestrari Robledo", videoUrl: "https://youtube.com/shorts/uT10MoIEEu8?feature=share" },
    ],
  },
  {
    username: "MeditANDO",
    comunidad: "MeditANDO",
    creador: "Dani",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Walter Fabian Butkus", videoUrl: "https://youtube.com/shorts/VgLU8kdkW4k?feature=share" },
      { id: 2, nombre: "Nidia Franco", videoUrl: "https://youtube.com/shorts/Qrl_iedHPuw?feature=share" },
    ],
  },
  {
    username: "Experimentocasa",
    comunidad: "Club casa",
    creador: "Meli",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [{ id: 1, nombre: "Nancy Guerrina", videoUrl: "https://youtube.com/shorts/vHLYjJj4MJY" }],
  },
  {
    username: "Leonel",
    comunidad: "Club de Membresías",
    creador: "Leo",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Juli", videoUrl: "https://youtu.be/14hI-7j2mdg" },
      { id: 2, nombre: "Florencia Tristan", videoUrl: "https://youtube.com/shorts/ETNgjBXzg34" },
    ],
  },
  {
    username: "Jime_Agorreca",
    comunidad: "Ninjas de la publicidad",
    creador: "Jime",
    descripcion: "Testimonios reales de nuestra comunidad",
    testimonios: [
      { id: 1, nombre: "Noe De Vita", videoUrl: "https://youtube.com/shorts/y3tWV-GGTo8?feature=share" },
      { id: 2, nombre: "Marce Leguizamon", videoUrl: "https://youtube.com/shorts/_RA_ucL62d0?feature=share" },
      { id: 3, nombre: "MarceLeguizamon2", videoUrl: "https://youtube.com/shorts/Iqp0QclDdis?feature=share" },
      { id: 4, nombre: "MarceLeguizamon3", videoUrl: "https://youtube.com/shorts/_SJOhL51pNc?feature=share" },
    ],
  },
];


export function getCreadorByUsername(username: string): CreadorData | undefined {
  return creadoresData.find((c) => c.username === username)
}
