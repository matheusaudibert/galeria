export const GALLERY = [
  {
    type: "set",
    date: "2025-04-24",
    folder: "2025-04-24",
    preview: ["07.png", "04.jpg", "03.jpg"],
    description: {
      'pt-BR': [
        "Minha primeira vez em São Paulo e meu primeiro evento tech, na ",
        { type: "mention", name: "Fiap", avatar: "/avatars/fiap.png", url: "https://www.fiap.com.br/" },
        ", sobre ",
        { type: "event", text: "Carreiras em T no mercado de tecnologia", url: "https://www.meetup.com/fiapmeetups/events/307085823/" },
        " com a ",
        { type: "mention", name: "Giulia Bordignon", avatar: "/avatars/spacecoding.jpg", url: "https://www.instagram.com/spacecoding/" },
        " como palestrante. Nesse evento eu pude conhecer meus melhores amigos da área pela primeira vez.",
      ],
      en: [
        "My first time in São Paulo and my first tech event, at ",
        { type: "mention", name: "Fiap", avatar: "/avatars/fiap.png", url: "https://www.fiap.com.br/" },
        ", about ",
        { type: "event", text: "T-shaped careers in the tech market", url: "https://www.meetup.com/fiapmeetups/events/307085823/" },
        " with ",
        { type: "mention", name: "Giulia Bordignon", avatar: "/avatars/spacecoding.jpg", url: "https://www.instagram.com/spacecoding/" },
        " as speaker. At this event I got to meet my best friends in tech for the first time.",
      ],
    },
    photos: [
      {
        file: "07.png",
        description: {
          'pt-BR': "Primeira vez viajando para São Paulo, eu estava bastante ansioso.",
          en: "First time traveling to São Paulo, I was quite anxious.",
        },
        location: { name: "Terminal Campos do Jordão", query: "Terminal+Rodoviário+Campos+do+Jordão" },
      },
      {
        file: "02.jpg",
        description: {
          'pt-BR': [
            "Almoço com meu sócio e amigo ",
            { type: "mention", name: "Caio André", avatar: "/avatars/caioandres.jpg", url: "https://www.instagram.com/caio_andress/" },
            " antes do evento.",
          ],
          en: [
            "Lunch with my partner and friend ",
            { type: "mention", name: "Caio André", avatar: "/avatars/caioandres.jpg", url: "https://www.instagram.com/caio_andress/" },
            " before the event.",
          ],
        },
        location: { name: "Zan Baolo do Juó", query: "Zan+Baolo+do+Juó+São+Paulo" },
      },
      { file: "03.jpg" },
      {
        file: "05.jpg",
        description: {
          'pt-BR': [
            "Com a palestrante do evento ",
            { type: "mention", name: "Giulia Bordignon", avatar: "/avatars/spacecoding.jpg", url: "https://www.instagram.com/spacecoding/" },
            ".",
          ],
          en: [
            "With the event's speaker ",
            { type: "mention", name: "Giulia Bordignon", avatar: "/avatars/spacecoding.jpg", url: "https://www.instagram.com/spacecoding/" },
            ".",
          ],
        },
        location: { name: "Fiap Paulista", query: "Fiap+Paulista+São+Paulo" },
      },
      { file: "04.jpg" },
      {
        file: "01.jpg",
        description: {
          'pt-BR': [
            "Lanche no McDonald's com o ",
            { type: "mention", name: "Vitor Souza", avatar: "/avatars/souzadev.jpg", url: "https://www.instagram.com/souzaa.dev" },
            " após o evento (estávamos morrendo de fome).",
          ],
          en: [
            "Snack at McDonald's with ",
            { type: "mention", name: "Vitor Souza", avatar: "/avatars/souzadev.jpg", url: "https://www.instagram.com/souzaa.dev" },
            " after the event (we were starving).",
          ],
        },
        location: { name: "Méqui 1000", query: "Méqui+1000+São+Paulo" },
      },
      { file: "06.jpg" },
    ],
  },

  // ── FOTO UNICA ─────────────────────────────────────────────
  // type: "single"
  // photo: nome do arquivo
  // description: { 'pt-BR': "...", en: "..." }
  //
  // Exemplo:
  // {
  //   type: "single",
  //   date: "2025-05-10",
  //   folder: "2025-05-10",
  //   photo: "foto.jpg",
  //   description: { 'pt-BR': "Minha primeira palestra.", en: "My first talk." },
  // },
]
