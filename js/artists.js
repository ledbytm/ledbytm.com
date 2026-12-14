/*
  ARCHIVIO ARTISTI
  Per aggiungere un artista copia un blocco { ... } e modificalo.
  - number: posizione nella griglia (0, 1, 2 ...)
  - slug: nome per l'URL (minuscole, trattini) -> ledbytm.com/#slug
  - sprite / spriteStatic: GIF animata e PNG statico in assets/artists/<slug>/
    (se mancano si vede la sagoma bianca)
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
    description: "Khodi, nome d'arte di Francesco Meroni (11 dicembre 2001), è un rapper italiano originario di Albavilla.",
    sprite: "assets/artists/khodi/sprite.gif",
    spriteStatic: "assets/artists/khodi/sprite.png",
    links: {
      instagram: "https://www.instagram.com/empirestategrizzly/",
      youtube: "https://www.youtube.com/@EmpireStateGrizzly"
    },
    videos: [
      {
        id: "BGnATOV9bYg", title: "BlitzTank", date: "2026-02-06", music: "Prod. Eddie",
        credits: [["Director", "Marco Trentin"], ["Styling", "Poison Studio"]]
      },
      {
        id: "sOXDsnxq40c", title: "DataBank", date: "2026-03-06", music: "Prod. Ddusi",
        credits: [["Director", "Marco Trentin"], ["DOP", "Piero Vinci"], ["VFX", "Renaldo Tarko"], ["Styling", "Poison Studio"]]
      },
      {
        id: "hsFhJZ15Le0", title: "440", date: "2026-03-27", music: "Prod. Ddusi",
        credits: [["Director", "Marco Trentin"], ["Styling", "Poison Studio"]]
      },
      {
        id: "ej67o7LkgPo", title: "Soldi e stress", date: "2026-05-08", music: "Prod. Blssd",
        credits: [["Director", "Marco Trentin"], ["Drone e VHS", "Drew Arts"], ["Styling", "Poison Studio"]]
      },
      {
        id: "Rs5OZ5Q8aVE", title: "Pop e perc", date: "2026-06-26", music: "Prod. Ddusi, Jaily",
        credits: [["Director", "Marco Trentin"], ["Styling", "Motivated Styling"]]
      },
      {
        id: "XiWjtpIpyvM", title: "Hai mai?", date: "2026-08-28", music: "Prod. Ddusi, Eddie",
        credits: [["Director", "Marco Trentin"], ["DOP", "Giorgio Zambrano"], ["Ass. DOP", "Francesco Sassaro"], ["Styling", "Lea Busoni, Motivated Styling"]]
      },
      {
        id: "gHUZQ8gfSUY", title: "Polo Emporio feat. Flaco G", date: "2026-09-18", music: "Prod. Eddie, Blssd",
        credits: [["Director", "Marco Trentin"], ["DP", "Giorgio Zambrano, Francesco Sassaro"], ["VFX", "Tekvision"]]
      }
    ]
  },
  {
    number: 1,
    slug: "astro",
    name: "Astro",
    handle: "@digitalastro3000",
    description: "Astro, nome d'arte di Rida Amhaouch (Acireale, luglio 2000), è un rapper italo-marocchino.",
    // sprite: "assets/artists/astro/sprite.gif",       // da aggiungere: finché manca si vede la sagoma
    // spriteStatic: "assets/artists/astro/sprite.png",
    links: {
      instagram: "https://www.instagram.com/digitalastro3000/",
      youtube: "https://www.youtube.com/channel/UCrP5GUBANTuH8Ob8MirRpdg"
    },
    videos: [
      {
        id: "PCkE8eWKwrQ",
        title: "CHROME HEARTS feat. Nerissima Serpe",
        date: "2026-07-06",
        music: "Prod. CuBeatz, KIID, Sadturs",
        credits: [
          ["Director", "Marco Trentin"],
          ["Shot", "Piero Vinci"],
          ["Art Direction", "Sabrina Salem"],
          ["Executive Direction", "Samuel Beraldi"]
        ]
      }
    ]
  },
  {
    number: 3,
    slug: "lito",
    name: "Lito",
    handle: "@itslitobaby",
    description: "Lito, nome d'arte di Lorenzo Vicentin Fornaca (Milano, 30 luglio 1997), è un rapper e produttore italiano.",
    // sprite: "assets/artists/lito/sprite.gif",        // da aggiungere: finché manca si vede la sagoma
    // spriteStatic: "assets/artists/lito/sprite.png",
    links: {
      instagram: "https://www.instagram.com/itslitobaby/",
      youtube: "https://www.youtube.com/@itslitobaby"
    },
    videos: [
      {
        id: "FqGicUHRAiY",
        title: "UNABOMBER",
        date: "2026-05-01",
        music: "Prod. Lito",
        credits: [
          ["Director", "Marco Trentin"],
          ["VFX", "11tony71"],
          ["VHS", "Drew Arts"]
        ]
      },
      {
        id: "M_RF7wA0CYE",
        title: "CHAN3L",
        date: "2026-12-04",
        music: "Prod. Young Miles, SEZDAKIDD & Xoxotic",
        credits: [
          ["Director", "Marco Trentin"],
          ["DP", "Francesco Sassaro"],
          ["Ex. Producer", "Samuel Beraldi"],
          ["Producers", "Lorenzo Tanzarella, Nicolò Marcato, Alessandro Facca"],
          ["1st AC", "Luca Monaro"],
          ["VFX e Compositing", "Mario Stabile"],
          ["3D", "fvcknyco"],
          ["AI", "Prod Tekvision"],
          ["Produzione", "LedByTM x No Regular Music"]
        ]
      }
    ]
  },
  {
    number: 4,
    slug: "melons",
    name: "Melons",
    handle: "@melonselpejorrr",
    description: "",
    // sprite: "assets/artists/melons/sprite.gif",      // da aggiungere: finché manca si vede la sagoma
    // spriteStatic: "assets/artists/melons/sprite.png",
    links: {
      instagram: "https://www.instagram.com/melonselpejorrr/",
      youtube: "https://www.youtube.com/@melonselpejor"
    },
    videos: [
      {
        id: "B0MS736ZL00",
        title: "Man Down 4!",
        date: "2026-06-05",
        music: "Prod. Ddusi",
        credits: [
          ["Director", "Marco Trentin"],
          ["DP", "Giorgio Zambrano"],
          ["VHS", "Francesco Sassaro"],
          ["Drone", "Drew Arts"],
          ["Fotografo", "Wassupeffe"]
        ]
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
          ["Director", "Marco Trentin"],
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
          ["Director", "Marco Trentin"]
        ]
      }
    ]
  },
  {
    number: 6,
    slug: "abby-6ix",
    name: "Abby 6ix",
    handle: "@abby6ix",
    description: "",
    // sprite: "assets/artists/abby-6ix/sprite.gif",    // da aggiungere: finché manca si vede la sagoma
    // spriteStatic: "assets/artists/abby-6ix/sprite.png",
    links: {
      instagram: "https://www.instagram.com/abby6ix/",
      youtube: "https://www.youtube.com/@b6ixsquad809"
    },
    videos: [
      {
        id: "FeWT1AsCmEk",
        title: "JAIL OF MILAN 3",
        date: "2026-05-14",
        music: "Prod. Breezy, Linx",
        credits: [
          ["Director", "Marco Trentin"],
          ["Color", "Marco Trentin"],
          ["Edit, VFX e AI", "yohdistro"],
          ["Styling", "Motivated Styling"]
        ]
      },
      {
        id: "l0k00rG13Pg",
        title: "TRUE RELIGION",
        date: "2026-06-19",
        music: "Prod. Ddusi, Breezy",
        credits: [
          ["Director", "Marco Trentin"],
          ["VHS", "Francesco Sassaro, Marco Trentin"],
          ["Styling", "Motivated Styling"]
        ]
      }
    ]
  },
  {
    number: 7,
    slug: "over-lapa",
    name: "Over Lapa",
    handle: "@over_lapa",
    description: "",
    // sprite: "assets/artists/over-lapa/sprite.gif",   // da aggiungere: finché manca si vede la sagoma
    // spriteStatic: "assets/artists/over-lapa/sprite.png",
    links: {
      instagram: "https://www.instagram.com/over_lapa/",
      youtube: "https://www.youtube.com/@Lapa_OVER"
    },
    videos: [
      {
        id: "k1jMkJPH8rs",
        title: "DOPE",
        date: "2026-06-26",
        credits: [
          ["Director", "Marco Trentin"],
          ["Art Director", "Stefano Rielli"],
          ["DP", "Francesco Sassaro"],
          ["1st AC", "Luca Monaro"],
          ["Drone", "Drew Arts"]
        ]
      }
    ]
  }
];

/* Caselle totali della griglia (arrotondate a multipli di 12; quelle vuote mostrano "?") */
window.DEX_SLOTS = 36;
