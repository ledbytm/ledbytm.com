/*
  NOTIZIE (home)
  Freestyle su Instagram, annunci, trailer: cose che non stanno nella scheda dell'artista.
  La home mostra le 6 più recenti (2 grandi + 4 a lato), dalla più nuova. Per aggiungerne una copia un blocco { ... }:
  - date: AAAA-MM-GG (giorno del post)
  - artist: lo slug dell'artista in js/artists.js
  - tag: Freestyle, Trailer, Album, Singolo, Live, Annuncio...
  - title / text: titolo ("X ha annunciato ...") e due righe da magazine
  - cover (facoltativo): copertina dell'uscita annunciata, in assets/covers/
  - url: SEMPRE il link al post o al reel Instagram, mai YouTube
  - trailer: true se è l'annuncio di un singolo o di un progetto (compare "Guarda il trailer")
  - youtube (facoltativo): ID YouTube, se il video è uscito anche lì si guarda direttamente in pagina
  - image: immagine in assets/news/
*/
window.NEWS = [
  {
    date: "2026-12-17",
    artist: "ddusi",
    tag: "Singolo",
    title: "Ddusi ha pubblicato Infuso",
    text: "Il nuovo singolo di Ddusi esce su Steel Music, prodotto da Ddusi insieme a Breezy. Il video lo firmano Marco Trentin e NOEM: lo trovi anche nella sua scheda, tra gli artisti.",
    url: "https://www.instagram.com/reel/DhDPUyMtzsZ/",
    image: "https://i.ytimg.com/vi/-3HMPctAjcs/maxresdefault.jpg"   // fotogramma del video, senza il tasto play di Instagram
  },
  {
    date: "2026-12-17",
    artist: "artie-5ive",
    tag: "Freestyle",
    title: "Artie 5ive ha pubblicato Harder Better Faster Stronger",
    text: "Un freestyle sul beat di Young Miles, fuori su Steel Music con l'hashtag #ASPETTANDOVITTORIA. Il video è diretto da LedByTM e Tommaso Vicentini.",
    url: "https://www.instagram.com/reel/DhApQTUp8o_/",
    image: "assets/news/DhApQTUp8o_.jpg"
  },
  {
    date: "2026-12-07",
    artist: "khodi",
    tag: "EP",
    title: "Khodi ha annunciato BLANK, il suo primo EP",
    text: "«Il mio primo ep è pronto»: Khodi lo annuncia con un video, il progetto si chiama BLANK.",
    url: "https://www.instagram.com/p/DgpfHnABhWg/",
    trailer: true,
    image: "assets/news/DgpfHnABhWg.jpg"
  },
  {
    date: "2026-11-24",
    artist: "idra-rxx",
    tag: "Live",
    title: "Idra RXX ha annunciato il suo primo concerto a Roma",
    text: "Il trailer del live arriva insieme all'annuncio: i biglietti del primo concerto di Idra RXX escono il 25 novembre alle 14.",
    url: "https://www.instagram.com/p/DgIB17FuxxE/",
    trailer: true,
    image: "assets/news/DgIB17FuxxE.jpg"
  },
  {
    date: "2026-11-18",
    artist: "idra-rxx",
    tag: "Album",
    title: "Idra RXX ha annunciato La Locandiera, il suo primo album",
    text: "Un trailer animato per presentare l'album d'esordio, fuori venerdì 20 novembre.",
    url: "https://www.instagram.com/p/Df4j5ocOc7k/",
    trailer: true,
    image: "assets/news/Df4j5ocOc7k.jpg",
    cover: "assets/covers/la-locandiera.jpg"
  },
  {
    date: "2026-10-28",
    artist: "dagood",
    tag: "Trailer",
    title: "Dagood ha annunciato DEMONIO - In attesa della grazia",
    text: "Il trailer del nuovo progetto, a due giorni dall'uscita di venerdì 30 ottobre.",
    url: "https://www.instagram.com/p/DfCe_J0ofj8/",
    trailer: true,
    image: "assets/news/DfCe_J0ofj8.jpg",
    cover: "assets/covers/demonio.jpg"
  },
  {
    date: "2026-10-07",
    artist: "dagood",
    tag: "Singolo",
    title: "Dagood ha annunciato NENA con twentyone",
    text: "Il primo capitolo di DEMONIO - In attesa della grazia: il singolo esce venerdì 9 ottobre a mezzanotte.",
    url: "https://www.instagram.com/p/DeMVrWGIeGO/",
    trailer: true,
    image: "assets/news/DeMVrWGIeGO.jpg",
    cover: "assets/covers/nena.jpg"
  },
  {
    date: "2026-09-18",
    artist: "astro",
    tag: "Freestyle",
    title: "Astro ha pubblicato un freestyle da New York",
    text: "Girato a New York nei giorni della sfilata di Domenico Formichetti, aspettando il tour: «ci vediamo in tour, manca poco».",
    url: "https://www.instagram.com/p/Ddb4nkwC4oN/",
    image: "assets/news/Ddb4nkwC4oN.jpg"
  },
  {
    date: "2026-06-10",
    artist: "astro",
    tag: "Album",
    title: "Astro ha annunciato WAR, il suo nuovo album",
    text: "Il video che lo annuncia, due giorni prima dell'uscita: WAR è fuori venerdì 12 giugno all'1:00.",
    url: "https://www.instagram.com/p/DZZ5liZiPmG/",
    trailer: true,
    image: "assets/news/DZZ5liZiPmG.jpg",
    cover: "assets/covers/war.jpg"
  }
];
