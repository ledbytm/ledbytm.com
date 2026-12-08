/*
  ARCHIVIO ARTISTI
  Per aggiungere un artista copia un blocco { ... } e modificalo.
  - slug: nome per l'URL (minuscole, trattini) -> ledbytm.com/#slug
  - sprite / spriteStatic: GIF animata e PNG statico in assets/artists/<slug>/
  - stats: valori 0-100 per il grafico esagonale (puramente estetici)
  - videos: basta l'ID di YouTube (la parte dopo "watch?v=")
*/
window.ARTISTS = [
  {
    slug: "artie-5ive",
    name: "Artie 5ive",
    types: ["Rap"],
    handle: "@artie_5ive",
    bio: "Rapper. Nell'archivio i videoclip girati per il progetto #ASPETTANDOVITTORIA.",
    sprite: "assets/artists/artie-5ive/sprite.gif",
    spriteStatic: "assets/artists/artie-5ive/sprite.png",
    photos: [
      "assets/artists/artie-5ive/photo-1.jpg",
      "assets/artists/artie-5ive/photo-2.jpg"
    ],
    links: {
      youtube: "https://www.youtube.com/@artie_5ive"
    },
    stats: { Flow: 88, Drip: 96, Energia: 84, Stile: 92, Hype: 80, Vibe: 86 },
    videos: [
      { id: "uLkGwEzLO64", title: "BOP BOP", project: "#ASPETTANDOVITTORIA" },
      { id: "pBNkcl2ibLc", title: "SWAG MUSIC", project: "#ASPETTANDOVITTORIA" }
    ]
  }
];

/* Caselle totali della griglia (quelle vuote appaiono come "???") */
window.DEX_SLOTS = 30;
