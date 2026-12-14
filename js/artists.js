/*
  ARCHIVIO ARTISTI
  Per aggiungere un artista copia un blocco { ... } e modificalo.
  - number: posizione nella griglia (0, 1, 2 ...)
  - slug: nome per l'URL (minuscole, trattini) -> ledbytm.com/#slug
  - sprite / spriteStatic: GIF animata e PNG statico in assets/artists/<slug>/
  - cry (facoltativo): breve suono .mp3 o .m4a che parte quando si clicca l'artista
  - videos: ID di YouTube (la parte dopo "watch?v="), data di uscita AAAA-MM-GG
    e crediti come coppie ["Ruolo", "Nome"]. L'ordine lo calcola il sito dalla data.
  - le visualizzazioni stanno in js/views.js: per aggiornarle lancia
    python3 tools/update-views.py
*/
window.ARTISTS = [
  {
    number: 0,
    slug: "khodi",
    name: "Khodi",
    handle: "@empirestategrizzly",
    description: "",
    sprite: "assets/artists/khodi/sprite.gif",
    spriteStatic: "assets/artists/khodi/sprite.png",
    links: {
      instagram: "https://www.instagram.com/empirestategrizzly/",
      youtube: "https://www.youtube.com/@EmpireStateGrizzly"
    },
    videos: [
      {
        id: "BGnATOV9bYg", title: "BlitzTank", date: "2026-02-06", music: "Prod. Eddie",
        credits: [["Regia", "Marco Trentin"], ["Styling", "Poison Studio"]]
      },
      {
        id: "sOXDsnxq40c", title: "DataBank", date: "2026-03-06", music: "Prod. Ddusi",
        credits: [["Regia", "Marco Trentin"], ["DOP", "Piero Vinci"], ["VFX", "Renaldo Tarko"], ["Styling", "Poison Studio"]]
      },
      {
        id: "hsFhJZ15Le0", title: "440", date: "2026-03-27", music: "Prod. Ddusi",
        credits: [["Regia", "Marco Trentin"], ["Styling", "Poison Studio"]]
      },
      {
        id: "ej67o7LkgPo", title: "Soldi e stress", date: "2026-05-08", music: "Prod. Blssd",
        credits: [["Regia", "Marco Trentin"], ["Drone e VHS", "dreew.arts"], ["Styling", "Poison Studio"]]
      },
      {
        id: "Rs5OZ5Q8aVE", title: "Pop e perc", date: "2026-06-26", music: "Prod. Ddusi, Jaily",
        credits: [["Regia", "Marco Trentin"], ["Styling", "Motivated Styling"]]
      },
      {
        id: "XiWjtpIpyvM", title: "Hai mai?", date: "2026-08-28", music: "Prod. Ddusi, Eddie",
        credits: [["Regia", "Marco Trentin"], ["DOP", "Giorgio Zambrano"], ["Ass. DOP", "Francesco Sassaro"], ["Styling", "Lea Busoni, Motivated Styling"]]
      },
      {
        id: "gHUZQ8gfSUY", title: "Polo Emporio feat. Flaco G", date: "2026-09-18", music: "Prod. Eddie, Blssd",
        credits: [["Regia", "Marco Trentin"], ["DP", "Giorgio Zambrano, Francesco Sassaro"], ["VFX", "Tekvision"]]
      }
    ]
  },
  {
    number: 5,
    slug: "artie-5ive",
    name: "Artie 5ive",
    handle: "@artie5ive",
    description: "Artie 5ive, nome d'arte di Ivan Arturo Barioli (Milano, 28 agosto 2000), è un rapper italo-sierraleonese.",
    sprite: "assets/artists/artie-5ive/sprite.gif",
    spriteStatic: "assets/artists/artie-5ive/sprite.png",
    cry: "assets/artists/artie-5ive/cry.mp3", // suono al clic sulla scheda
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

/* Caselle totali della griglia (arrotondate a multipli di 12; quelle vuote mostrano "?") */
window.DEX_SLOTS = 36;
