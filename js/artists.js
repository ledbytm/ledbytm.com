/*
  ARCHIVIO ARTISTI
  Per aggiungere un artista copia un blocco { ... } e modificalo.
  - number: il numero dell'artista (000 … 099); la griglia li mette in ordine
  - slug: nome per l'URL (minuscole, trattini) -> ledbytm.com/artisti.html#slug
  - sprite / spriteStatic: GIF animata e PNG statico in assets/artists/<slug>/
    (se mancano si vede la sagoma bianca)
  - cry (facoltativo): breve suono .mp3 o .m4a che parte quando si clicca l'artista
  - videos: ID di YouTube (la parte dopo "watch?v="), data di uscita AAAA-MM-GG
    e crediti come coppie ["Ruolo", "Nome"], con i ruoli in inglese (Director, DP, 1st AC, Photographer...). L'ordine lo calcola il sito dalla data.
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
        credits: [["Director", "Marco Trentin"], ["DP", "Piero Vinci"], ["VFX", "Renaldo Tarko"], ["Styling", "Poison Studio"]]
      },
      {
        id: "hsFhJZ15Le0", title: "440", date: "2026-03-27", music: "Prod. Ddusi",
        credits: [["Director", "Marco Trentin"], ["Styling", "Poison Studio"]]
      },
      {
        id: "ej67o7LkgPo", title: "Soldi e stress", date: "2026-05-08", music: "Prod. Blssd",
        credits: [["Director", "Marco Trentin"], ["Drone & VHS", "Drew Arts"], ["Styling", "Poison Studio"]]
      },
      {
        id: "Rs5OZ5Q8aVE", title: "Pop e perc", date: "2026-06-26", music: "Prod. Ddusi, Jaily",
        credits: [["Director", "Marco Trentin"], ["Styling", "Motivated Styling"]]
      },
      {
        id: "XiWjtpIpyvM", title: "Hai mai?", date: "2026-08-28", music: "Prod. Ddusi, Eddie",
        credits: [["Director", "Marco Trentin"], ["DP", "Giorgio Zambrano"], ["Assistant DP", "Francesco Sassaro"], ["Styling", "Lea Busoni, Motivated Styling"]]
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
    sprite: "assets/artists/astro/sprite.gif",
    spriteStatic: "assets/artists/astro/sprite.png",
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
          ["Camera Operator", "Piero Vinci"],
          ["Art Direction", "Sabrina Salem"],
          ["Executive Direction", "Samuel Beraldi"]
        ]
      }
    ]
  },
  {
    number: 97,
    slug: "lito",
    name: "Lito",
    handle: "@itslitobaby",
    description: "Lito, nome d'arte di Lorenzo Vicentin Fornaca (Milano, 30 luglio 1997), è un rapper e produttore italiano.",
    sprite: "assets/artists/lito/sprite.gif",
    spriteStatic: "assets/artists/lito/sprite.png",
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
          ["Executive Producer", "Samuel Beraldi"],
          ["Producer", "Lorenzo Tanzarella, Nicolò Marcato, Alessandro Facca"],
          ["1st AC", "Luca Monaro"],
          ["VFX & Compositing", "Mario Stabile"],
          ["3D", "fvcknyco"],
          ["AI", "Prod Tekvision"],
          ["Production", "LedByTM x No Regular Music"]
        ]
      }
    ]
  },
  {
    number: 45,
    slug: "melons",
    name: "Melons",
    handle: "@melonselpejorrr",
    description: "",
    sprite: "assets/artists/melons/sprite.gif",
    spriteStatic: "assets/artists/melons/sprite.png",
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
          ["Photographer", "Wassupeffe"]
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
          ["Assistant DP", "Francesco Sassaro"],
          ["Camera Operator", "Piero Vinci"],
          ["1st AC", "Weapty"],
          ["Photographer", "Wassupeffe"],
          ["Styling", "Andri Dalla"],
          ["Production", "The Hills"]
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
    sprite: "assets/artists/abby-6ix/sprite.gif",
    spriteStatic: "assets/artists/abby-6ix/sprite.png",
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
          ["Editing, VFX & AI", "yohdistro"],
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
    number: 8,
    slug: "dagood",
    name: "Dagood",
    handle: "@ynkdagood",
    description: "",
    sprite: "assets/artists/dagood/sprite.gif",
    spriteStatic: "assets/artists/dagood/sprite.png",
    links: {
      instagram: "https://www.instagram.com/ynkdagood/",
      youtube: "https://www.youtube.com/@DagoodYL-800ynk"
    },
    videos: [
      {
        id: "zvgPdv-rwmQ",
        title: "FIRST DAY OUT",
        date: "2026-06-05",
        credits: [
          ["Director", "Marco Trentin"]
        ]
      },
      {
        id: "gAgiljtK24A",
        title: "RODRIGO RISIVI",
        date: "2026-06-19",
        credits: [
          ["Director", "Marco Trentin"],
          ["Location & Diamonds", "Rodrigo Risivi"],
          ["Executive Producer", "Samuel Beraldi"]
        ]
      },
      {
        id: "GeIHV2i8C3k",
        title: "BRUCE WAYNE",
        date: "2026-07-24",
        credits: [
          ["Director", "Marco Trentin"],
          ["Executive Producer", "Matteo Stefani"],
          ["DP", "Daviko Toriya"],
          ["Producer", "Arianna Pera, Alessandro Guida"],
          ["Operator", "Ludovico Paiella"],
          ["1st AC", "Elena Grassi"],
          ["Gaffer", "David di Tullio"],
          ["Styling", "Ginevra Polverelli, Marco Mundo"],
          ["Editor & Colorist", "Marco Trentin"],
          ["VFX", "Mario Stabile"],
          ["BTS", "Federico Caraffa"],
          ["Production", "Borotalco.tv"]
        ]
      },
      {
        id: "wsKcIpdxPcA",
        title: "NENA feat. twentyone21",
        date: "2026-10-09",
        credits: [
          ["Director", "Marco Trentin"],
          ["Executive Producer", "Matteo Stefani"],
          ["Line Producer", "Alessandro Guida"],
          ["Producer", "Arianna Pera"],
          ["1st AD", "Riccardo Paolino"],
          ["Gaffer", "David di Tullio"],
          ["Styling", "Omar Mansour, Silvia Sorrentini"],
          ["Direction & Coordination", "Samuel Beraldi"],
          ["Production", "Borotalco.tv"]
        ]
      },
      {
        id: "nVvGSwPUdGo",
        title: "DENTRO L’AUDI",
        date: "2026-10-30",
        credits: [
          ["Director", "Marco Trentin"],
          ["Executive Producer", "Matteo Stefani"],
          ["Executive Director", "Samuel Beraldi"],
          ["DP", "Ludovico Paiella"],
          ["Producer", "Alessandro Guida"],
          ["1st AD", "Lorenzo Dellapasqua"],
          ["1st AC", "Elena Grasso"],
          ["Gaffer", "David Di Tullio"],
          ["Drone", "Marcello Rinaldi"],
          ["Styling", "Roberta Blasarin"],
          ["Make-up", "Miriam Frappetta"],
          ["Editor & Colorist", "Marco Trentin"],
          ["VFX", "NOEM"],
          ["Production", "Borotalco.tv"]
        ]
      }
    ]
  },
  {
    number: 20,
    slug: "idra-rxx",
    name: "Idra RXX",
    handle: "@idra.rxx",
    description: "",
    sprite: "assets/artists/idra-rxx/sprite.gif",
    spriteStatic: "assets/artists/idra-rxx/sprite.png",
    links: {
      instagram: "https://www.instagram.com/idra.rxx/",
      youtube: "https://www.youtube.com/@IDRARxx"
    },
    videos: [
      {
        id: "ihSbWWXvg5Q",
        title: "MOLLY GIRL feat. GREG Qx",
        date: "2026-09-11",
        credits: [
          ["Director", "Marco Trentin"],
          ["DP", "Francesco Sassaro, Giorgio Zambrano"],
          ["VFX", "Tekvision"],
          ["Photographer", "Gregorio Alessandrini"],
          ["Styling", "Omar Mansour"],
          ["Location", "September Park"],
          ["Producer", "Nicolò Marcato, Alessandro Facca"],
          ["Production", "NRM, LedByTM"]
        ]
      },
      {
        id: "60LmwziI9qU",
        title: "BARBARA",
        date: "2026-10-23",
        credits: [
          ["Director", "Marco Trentin"],
          ["DP", "Mattia Carvelli"],
          ["Executive Director", "Samuel Beraldi"],
          ["Production Support", "Lorenzo Tanzarella, Vrag"]
        ]
      },
      {
        id: "tv_TvrqPmy4",
        title: "La Locandiera (Trailer)",
        date: "2026-11-19",
        credits: [
          ["Director", "Marco Trentin, Idra RXX"],
          ["Creative Direction", "mt.visione"],
          ["Creative Executive", "Tommaso Mercorella"],
          ["AI Animation", "Tetrapp"]
        ]
      },
      {
        id: "kEcj2c8mo6k",
        title: "BBY€URO",
        date: "2026-12-11",
        credits: [
          ["Creative Direction", "Marco Trentin"],
          ["AI Video & Editing", "Tekvision"],
          ["Production", "LedByTM"]
        ]
      }
    ]
  },
  {
    number: 51,
    slug: "headows",
    name: "Headows",
    handle: "@headowss",
    description: "",
    sprite: "assets/artists/headows/sprite.gif",
    spriteStatic: "assets/artists/headows/sprite.png",
    links: {
      instagram: "https://www.instagram.com/headowss/",
      youtube: "https://www.youtube.com/@headows"
    },
    videos: [
      {
        id: "RI27iqpqJEQ",
        title: "Cara ft. Idra RXX",
        date: "2026-11-06",
        music: "Prod. KidRxb",
        credits: [
          ["Director", "Andrea Calvitti, Francesco Sassaro, Marco Trentin"],
          ["1st AC", "Giorgio Zambrano"],
          ["Photographer", "Midi"],
          ["GFX", "1Volpe, sonobolo"]
        ]
      }
    ]
  },
  {
    number: 4,
    slug: "ddusi",
    name: "Ddusi",
    handle: "@bigddusi",
    description: "",
    sprite: "assets/artists/ddusi/sprite.gif",
    spriteStatic: "assets/artists/ddusi/sprite.png",
    links: {
      instagram: "https://www.instagram.com/bigddusi/",
      youtube: "https://www.youtube.com/@ddusiofficial"
    },
    videos: [
      {
        id: "-3HMPctAjcs",
        title: "INFUSO",
        date: "2026-12-17",
        music: "Prod. Ddusi, Breezy",
        credits: [
          ["Director", "Marco Trentin, NOEM"]
        ]
      }
    ]
  },
  {
    number: 49,
    slug: "davidd",
    name: "Davìdd",
    handle: "@loyaldavidd",
    description: "",
    sprite: "assets/artists/davidd/sprite.gif",
    spriteStatic: "assets/artists/davidd/sprite.png",
    links: {
      instagram: "https://www.instagram.com/loyaldavidd/",
      youtube: "https://www.youtube.com/@LoyalDavid"
    },
    videos: [
      {
        id: "cbf9EQIQkxE",
        title: "Bello&Bravo",
        date: "2026-10-02",
        credits: [
          ["Director", "Marco Trentin"]
        ]
      },
      {
        id: "bpK2tn54rHI",
        title: "Suv Nero",
        date: "2025-12-17",
        credits: [
          ["Director", "Marco Trentin"]
        ]
      },
      {
        id: "of33cCZgPK8",
        title: "BVBB",
        date: "2025-12-10",
        credits: [
          ["Director", "Marco Trentin"]
        ]
      },
      {
        id: "4f2rfvXVpfo",
        title: "Noi Due",
        date: "2025-12-03",
        credits: [
          ["Director", "Marco Trentin"]
        ]
      }
    ]
  },
  {
    number: 9,
    slug: "over-lapa",
    name: "Over Lapa",
    handle: "@over_lapa",
    description: "",
    sprite: "assets/artists/over-lapa/sprite.gif",
    spriteStatic: "assets/artists/over-lapa/sprite.png",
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

/* Caselle ancora da sbloccare: solo il numero, mai il nome (il file è pubblico).
   La griglia mostra gli artisti e queste caselle, in ordine di numero */
window.LOCKED = [2, 10, 17, 21, 82, 99];

/* Sagome degli artisti nascosti (numero → immagine già trasformata in sagoma bianca).
   Non mettere mai qui lo sprite originale né il nome: il file è pubblico. */
window.TEASERS = {
  2: "assets/teasers/283c31e0.png",
  10: "assets/teasers/79a455c4.png",
  17: "assets/teasers/0e26125f.png",
  21: "assets/teasers/5746f31c.png",
  82: "assets/teasers/5d84aa1c.png",
  99: "assets/teasers/c301a545.png"
};
