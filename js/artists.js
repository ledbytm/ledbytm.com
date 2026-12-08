/*
  ARCHIVIO ARTISTI
  Per aggiungere un artista copia un blocco { ... } e modificalo.
  - number: posizione nella griglia (1, 2, 3 ...)
  - slug: nome per l'URL (minuscole, trattini) -> ledbytm.com/#slug
  - sprite / spriteStatic: GIF animata e PNG statico in assets/artists/<slug>/
  - videos: ID di YouTube (la parte dopo "watch?v="), data di uscita AAAA-MM-GG
    e crediti come coppie ["Ruolo", "Nome"]. L'ordine lo calcola il sito dalla data.
*/
window.ARTISTS = [
  {
    number: 5,
    slug: "artie-5ive",
    name: "Artie 5ive",
    types: ["Rap"],
    handle: "@artie5ive",
    description: "Artie 5ive, nome d'arte di Ivan Arturo Barioli (Milano, 28 agosto 2000), è un rapper italo-sierraleonese.",
    sprite: "assets/artists/artie-5ive/sprite.gif",
    spriteStatic: "assets/artists/artie-5ive/sprite.png",
    links: {
      instagram: "https://www.instagram.com/artie5ive/",
      youtube: "https://www.youtube.com/@artie_5ive"
    },
    videos: [
      {
        id: "pBNkcl2ibLc",
        title: "SWAG MUSIC",
        date: "2026-05-15",
        music: "Prod. Young Miles",
        credits: [
          ["Regia", "Marco Trentin"],
          ["DP", "Giorgio Zambrano"],
          ["Ass. DP", "Francesco Sassaro"],
          ["Camera Operator", "Piero Vinci"],
          ["1st AC", "Weapty"],
          ["Fotografo", "Wassupeffe"],
          ["Styling", "Andri Dalla"],
          ["Produzione", "The Hills"]
        ]
      },
      {
        id: "uLkGwEzLO64",
        title: "BOP BOP",
        date: "2026-07-17",
        music: "Prod. Ddusi",
        credits: [
          ["Regia", "Marco Trentin"]
        ]
      }
    ]
  }
];

/* Caselle totali della griglia (quelle vuote appaiono come "???") */
window.DEX_SLOTS = 30;
